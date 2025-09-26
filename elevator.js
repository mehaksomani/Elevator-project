/**
 * Elevator Class - Core elevator simulation logic
 * Implements all requirements from the specification
 */
class Elevator {
    constructor(id) {
        this.id = id;
        this.currentFloor = 1;
        this.isMoving = false;
        this.direction = null; // 'up' or 'down'
        this.queue = []; // Array of floor numbers to visit in order
        this.movementTimer = null;
        this.selectedFlashTimer = null;
        
        this.createElement();
        this.updateDisplay();
        this.updateLamps();
    }
    
    /**
     * Creates the HTML elements for this elevator
     */
    createElement() {
        const container = document.getElementById('elevators-container');
        const elevatorDiv = document.createElement('div');
        elevatorDiv.className = 'elevator loading';
        elevatorDiv.style.animationDelay = `${(this.id - 1) * 0.1}s`;
        
        elevatorDiv.innerHTML = `
            <div class="elevator-header">エレベーター ${this.id}</div>
            <div class="display-panel" id="display-${this.id}">
                <span class="floor-number">1</span>
            </div>
            <div class="floor-buttons">
                ${[6,5,4,3,2,1].map(floor => `
                    <button class="floor-button" onclick="elevators[${this.id-1}].pressButton(${floor})">
                        <span>${floor}F</span>
                        <div class="lamp" id="lamp-${this.id}-${floor}"></div>
                    </button>
                `).join('')}
            </div>
            <div class="queue-display">
                <strong>待機中:</strong> <span id="queue-${this.id}">なし</span>
            </div>
            <div class="status-indicator status-idle" id="status-${this.id}">待機中</div>
        `;
        container.appendChild(elevatorDiv);
    }
    
    /**
     * Updates the display panel with current floor and direction arrow
     */
    updateDisplay() {
        const display = document.getElementById(`display-${this.id}`);
        const arrow = this.isMoving ? (this.direction === 'up' ? '↑' : '↓') : '';
        display.innerHTML = `
            ${arrow ? `<span class="arrow">${arrow}</span>` : ''}
            <span class="floor-number">${this.currentFloor}</span>
        `;
    }
    
    /**
     * Updates the lamp states for all floors
     * Current floor: red (●), Destination floors: green (◎)
     */
    updateLamps() {
        for (let floor = 1; floor <= 6; floor++) {
            const lamp = document.getElementById(`lamp-${this.id}-${floor}`);
            if (lamp) {
                lamp.className = 'lamp';
                
                if (floor === this.currentFloor) {
                    lamp.classList.add('current');
                } else if (this.queue.includes(floor)) {
                    lamp.classList.add('destination');
                }
            }
        }
    }
    
    /**
     * Updates the queue display showing pending destinations
     */
    updateQueueDisplay() {
        const queueDisplay = document.getElementById(`queue-${this.id}`);
        if (queueDisplay) {
            queueDisplay.textContent = this.queue.length > 0 ? this.queue.join(' → ') + 'F' : 'なし';
        }
    }
    
    /**
     * Updates the status indicator
     */
    updateStatus() {
        const statusElement = document.getElementById(`status-${this.id}`);
        if (statusElement) {
            if (this.isMoving) {
                statusElement.className = 'status-indicator status-moving';
                statusElement.textContent = `移動中 (${this.direction === 'up' ? '↑' : '↓'})`;
            } else if (this.queue.length > 0) {
                statusElement.className = 'status-indicator status-queue';
                statusElement.textContent = '待機中 (目的地あり)';
            } else {
                statusElement.className = 'status-indicator status-idle';
                statusElement.textContent = '待機中';
            }
        }
    }
    
    /**
     * Handles button press events
     * @param {number} floor - The floor button that was pressed
     */
    pressButton(floor) {
        console.log(`Elevator ${this.id}: Button ${floor} pressed`);
        
        // Requirement ④: If current floor is selected, flash lamp for 200ms
        if (floor === this.currentFloor) {
            this.flashCurrentFloor(floor);
            return;
        }
        
        // Add to queue if not already present
        if (!this.queue.includes(floor)) {
            this.queue.push(floor);
            this.updateQueueDisplay();
            console.log(`Elevator ${this.id}: Added floor ${floor} to queue:`, this.queue);
        }
        
        this.updateLamps();
        this.updateStatus();
        
        // Start movement if not already moving
        if (!this.isMoving) {
            this.startMovement();
        }
    }
    
    /**
     * Flashes the current floor lamp yellow for 200ms
     * @param {number} floor - The current floor
     */
    flashCurrentFloor(floor) {
        const lamp = document.getElementById(`lamp-${this.id}-${floor}`);
        if (lamp) {
            lamp.classList.add('selected');
            
            if (this.selectedFlashTimer) {
                clearTimeout(this.selectedFlashTimer);
            }
            
            this.selectedFlashTimer = setTimeout(() => {
                lamp.classList.remove('selected');
                this.updateLamps(); // Restore original state
            }, 200);
        }
    }
    
    /**
     * Starts the elevator movement sequence
     */
    startMovement() {
        if (this.queue.length === 0) {
            this.isMoving = false;
            this.direction = null;
            this.updateDisplay();
            this.updateStatus();
            return;
        }
        
        this.isMoving = true;
        const targetFloor = this.queue[0];
        this.direction = targetFloor > this.currentFloor ? 'up' : 'down';
        
        console.log(`Elevator ${this.id}: Starting movement from floor ${this.currentFloor} to ${targetFloor} (${this.direction})`);
        
        this.updateDisplay();
        this.updateStatus();
        
        // Move after 1 second interval
        this.movementTimer = setTimeout(() => {
            this.moveOneFloor();
        }, 1000);
    }
    
    /**
     * Moves the elevator one floor in the current direction
     */
    moveOneFloor() {
        // Move one floor
        if (this.direction === 'up') {
            this.currentFloor++;
        } else {
            this.currentFloor--;
        }
        
        console.log(`Elevator ${this.id}: Moved to floor ${this.currentFloor}`);
        
        this.updateDisplay();
        this.updateLamps();
        
        // Check if we've reached a destination floor
        const targetIndex = this.queue.indexOf(this.currentFloor);
        if (targetIndex !== -1) {
            // Remove this floor from queue
            this.queue.splice(targetIndex, 1);
            this.updateQueueDisplay();
            console.log(`Elevator ${this.id}: Reached destination floor ${this.currentFloor}. Remaining queue:`, this.queue);
        }
        
        // Determine next action
        if (this.queue.length > 0) {
            const nextTarget = this.queue[0];
            if (this.currentFloor !== nextTarget) {
                // Continue moving towards next target
                this.direction = nextTarget > this.currentFloor ? 'up' : 'down';
                this.updateDisplay();
                this.updateStatus();
                
                this.movementTimer = setTimeout(() => {
                    this.moveOneFloor();
                }, 1000);
            } else {
                // We're already at the next target, remove it and continue
                this.queue.shift();
                this.updateQueueDisplay();
                this.updateStatus();
                this.startMovement();
            }
        } else {
            // No more floors to visit - stop
            this.isMoving = false;
            this.direction = null;
            this.updateDisplay();
            this.updateLamps();
            this.updateStatus();
            console.log(`Elevator ${this.id}: Movement completed`);
        }
    }
    
    /**
     * Resets the elevator to initial state
     */
    reset() {
        // Clear any existing timers
        if (this.movementTimer) {
            clearTimeout(this.movementTimer);
            this.movementTimer = null;
        }
        if (this.selectedFlashTimer) {
            clearTimeout(this.selectedFlashTimer);
            this.selectedFlashTimer = null;
        }
        
        // Reset state
        this.currentFloor = 1;
        this.isMoving = false;
        this.direction = null;
        this.queue = [];
        
        // Update displays
        this.updateDisplay();
        this.updateLamps();
        this.updateQueueDisplay();
        this.updateStatus();
        
        console.log(`Elevator ${this.id}: Reset to initial state`);
    }
    
    /**
     * Sets the elevator to a specific floor (for testing)
     * @param {number} floor - Floor to set as current
     */
    setFloor(floor) {
        if (floor >= 1 && floor <= 6) {
            this.currentFloor = floor;
            this.updateDisplay();
            this.updateLamps();
            console.log(`Elevator ${this.id}: Set to floor ${floor}`);
        }
    }
    
    /**
     * Gets current status information
     * @returns {Object} Status object with elevator information
     */
    getStatus() {
        return {
            id: this.id,
            currentFloor: this.currentFloor,
            isMoving: this.isMoving,
            direction: this.direction,
            queue: [...this.queue], // Copy of queue
            queueLength: this.queue.length
        };
    }
}