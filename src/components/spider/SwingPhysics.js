import * as THREE from 'three';

export const SWING_STATES = {
  IDLE: 'IDLE',
  ENTERING: 'ENTERING',
  SHOOTING: 'SHOOTING',
  SWINGING: 'SWINGING',
  RELEASE: 'RELEASE',
  EXITING: 'EXITING',
};

export class SwingPhysicsEngine {
  constructor() {
    this.state = SWING_STATES.IDLE;
    this.timeInState = 0;
    
    // Anchor in world space (above viewport)
    this.anchor = new THREE.Vector3(1.5, 12.0, -1.5);
    this.ropeLength = 11.0;
    
    // Dynamic vectors
    this.characterPos = new THREE.Vector3(-25, 14, -2);
    this.characterRot = new THREE.Euler(0, 0, 0);
    this.velocity = new THREE.Vector3(0, 0, 0);
    this.handPos = new THREE.Vector3();
    
    // Web shooting progress (0 to 1)
    this.webProgress = 0;
    this.isWebAttached = false;
    
    // Pendulum angle in radians
    this.angle = -Math.PI * 0.38; // starts at approx -68 degrees (left)
    this.angularVelocity = 0;
    this.angularAcceleration = 0;
    this.gravity = 28.0;
    
    // Release trajectory variables
    this.releasePos = new THREE.Vector3();
    this.releaseVelocity = new THREE.Vector3();
  }

  startSwing(customAnchor) {
    if (this.state !== SWING_STATES.IDLE) return;
    
    if (customAnchor) {
      this.anchor.copy(customAnchor);
    } else {
      // Dynamic natural anchor point near top center
      this.anchor.set(0.8 + (Math.random() - 0.5) * 1.5, 11.5, -1.8);
    }
    
    this.state = SWING_STATES.ENTERING;
    this.timeInState = 0;
    this.webProgress = 0;
    this.isWebAttached = false;
    
    // Initial start position off top-left
    this.angle = -Math.PI * 0.36; // ~-65 degrees
    this.ropeLength = 10.8;
    this.angularVelocity = 1.35; // Initial push into the swing
    
    // Initial entrance pose
    this.characterPos.set(-20, 11, -2);
    this.characterRot.set(0, 0, 0.4);
  }

  update(delta) {
    if (this.state === SWING_STATES.IDLE) return;

    // Clamp delta to avoid physics jumping on tab switch
    const dt = Math.min(delta, 0.04);
    this.timeInState += dt;

    switch (this.state) {
      case SWING_STATES.ENTERING: {
        // Fast dynamic dive toward the web attach point
        const targetX = this.anchor.x + Math.sin(this.angle) * this.ropeLength;
        const targetY = this.anchor.y - Math.cos(this.angle) * this.ropeLength;
        
        this.characterPos.x += (targetX - this.characterPos.x) * 8.0 * dt;
        this.characterPos.y += (targetY - this.characterPos.y) * 8.0 * dt;
        this.characterPos.z = -1.8;
        
        // Tilt forward diving
        this.characterRot.z = -0.6;
        this.characterRot.y = 0.3;
        this.characterRot.x = 0.2;

        if (this.timeInState > 0.18 || Math.abs(this.characterPos.x - targetX) < 2.0) {
          this.state = SWING_STATES.SHOOTING;
          this.timeInState = 0;
        }
        break;
      }

      case SWING_STATES.SHOOTING: {
        // Shoot web rapidly toward anchor point
        this.webProgress = Math.min(1.0, this.webProgress + dt * 9.0);
        
        // Continue slight momentum toward start of swing
        this.characterPos.x += 6.5 * dt;
        this.characterPos.y -= 2.0 * dt;
        
        // Character raises hand and faces forward
        this.characterRot.z = -0.4;
        this.characterRot.y = 0.25;

        if (this.webProgress >= 1.0) {
          this.isWebAttached = true;
          this.state = SWING_STATES.SWINGING;
          this.timeInState = 0;
          this.angularVelocity = 1.6; // High momentum forward swing
        }
        break;
      }

      case SWING_STATES.SWINGING: {
        // Realistic pendulum physics equation:
        // alpha = -(g / L) * sin(theta)
        this.angularAcceleration = -(this.gravity / this.ropeLength) * Math.sin(this.angle);
        
        // Slight aerodynamic damping
        this.angularVelocity += this.angularAcceleration * dt;
        this.angularVelocity *= 0.998;
        this.angle += this.angularVelocity * dt;

        // Compute 3D position along the curved arc
        const targetX = this.anchor.x + Math.sin(this.angle) * this.ropeLength;
        const targetY = this.anchor.y - Math.cos(this.angle) * this.ropeLength;
        const targetZ = this.anchor.z + Math.cos(this.angle * 0.8) * 0.8;

        this.characterPos.set(targetX, targetY, targetZ);

        // Body rotation: tangent to pendulum arc + dynamic bank roll
        // Tangent angle = angle (perpendicular to radial line)
        const tangentAngle = this.angle + (this.angularVelocity > 0 ? 0 : Math.PI);
        this.characterRot.z = THREE.MathUtils.lerp(this.characterRot.z, tangentAngle * 0.85, 12 * dt);
        this.characterRot.y = THREE.MathUtils.lerp(this.characterRot.y, this.angularVelocity * 0.12, 10 * dt);
        this.characterRot.x = THREE.MathUtils.lerp(this.characterRot.x, Math.sin(this.angle) * 0.35, 10 * dt);

        // Web release trigger point:
        // Release when swinging upwards past the bottom center (angle > 0.45 rad / ~26 degrees)
        // and velocity is still strong upwards/forwards
        if (this.angle > 0.48 && this.angularVelocity > 0) {
          this.state = SWING_STATES.RELEASE;
          this.timeInState = 0;
          this.isWebAttached = false;
          
          // Tangential release linear velocity: V = omega * R
          const linearSpeed = this.angularVelocity * this.ropeLength;
          // Tangent direction is perpendicular to (sin(theta), -cos(theta)) -> (cos(theta), sin(theta))
          const vx = Math.cos(this.angle) * linearSpeed * 1.05;
          const vy = Math.sin(this.angle) * linearSpeed * 1.05 + 2.5; // Upward kick
          const vz = (Math.random() - 0.5) * 1.2;

          this.releaseVelocity.set(vx, vy, vz);
          this.releasePos.copy(this.characterPos);
        }
        break;
      }

      case SWING_STATES.RELEASE: {
        // Web is released! Character launches into free-flight ballistic arc
        this.webProgress = Math.max(0, this.webProgress - dt * 6.0);

        // Apply ballistic movement: v = v0 + g * t
        this.releaseVelocity.y -= 18.0 * dt; // Gravity in free flight
        this.characterPos.addScaledVector(this.releaseVelocity, dt);

        // Acrobatic mid-air flip and forward streamline
        this.characterRot.z += 5.5 * dt; // Spin / tuck rotation
        this.characterRot.y += 1.8 * dt;
        this.characterRot.x = 0.2;

        if (this.timeInState > 0.75 || this.characterPos.x > 18 || this.characterPos.y < -8) {
          this.state = SWING_STATES.EXITING;
          this.timeInState = 0;
        }
        break;
      }

      case SWING_STATES.EXITING: {
        // Complete exit out of the right boundary
        this.releaseVelocity.x *= 1.02;
        this.characterPos.addScaledVector(this.releaseVelocity, dt);

        if (this.characterPos.x > 30 || this.timeInState > 0.6) {
          this.state = SWING_STATES.IDLE;
          this.timeInState = 0;
          this.webProgress = 0;
          this.isWebAttached = false;
          this.characterPos.set(-25, 14, -2);
        }
        break;
      }
    }
  }

  getWebHandPosition() {
    // Offset from character center to right hand holding web
    const handOffset = new THREE.Vector3(0.5, 0.9, 0.4);
    handOffset.applyEuler(this.characterRot);
    this.handPos.copy(this.characterPos).add(handOffset);
    return this.handPos;
  }
}
