/**
 * Application Logic and Test Functions
 * Initializes elevators and provides test scenario functions
 */

// Global array to hold all elevator instances
let elevators = [];

/**
 * Initialize the application when DOM is loaded
 */
document.addEventListener('DOMContentLoaded', function() {
    initializeElevators();
    console.log('Elevator Simulator initialized with 6 elevators');
});

/**
 * Creates and initializes 6 elevator instances
 */
function initializeElevators() {
    elevators = [];
    const container = document.getElementById('elevators-container');
    
    // Clear existing elevators
    container.innerHTML = '';
    
    // Create 6 elevators
    for (let i = 1; i <= 6; i++) {
        elevators.push(new Elevator(i));
    }
    
    console.log('All elevators initialized');
}

/**
 * Test Scenario 1: From floor 1, press buttons 6 and 4
 * Expected: Should go to 4th floor first, then 6th floor (4→6)
 * Requirement ①: 現在階が1階の時、6と4のボタンを押下すると4階を通過して6階で停止
 */
function runTestScenario1() {
    console.log('=== Running Test Scenario 1 ===');
    console.log('Starting from floor 1, pressing buttons 6 and 4');
    console.log('Expected behavior: 1 → 6 → 4 (should pass through 4th floor going to 6th, then return to 4th)');
    
    const elevator = elevators[0];
    elevator.reset();
    elevator.setFloor(1);
    
    setTimeout(() => {
        elevator.pressButton(6);
        console.log('Pressed button 6');
    }, 100);
    
    setTimeout(() => {
        elevator.pressButton(4);
        console.log('Pressed button 4');
        console.log('Queue should be: [6, 4]');
    }, 200);
}

/**
 * Test Scenario 2: From floor 2, press buttons 6 then 1
 * Expected: Should go 2→6→1
 * Requirement ②: 現在階が2階の時、6、1の順にボタンを押下すると2階⇒6階⇒1階
 */
function runTestScenario2() {
    console.log('=== Running Test Scenario 2 ===');
    console.log('Starting from floor 2, pressing buttons 6 and 1');
    console.log('Expected behavior: 2 → 6 → 1');
    
    const elevator = elevators[1];
    elevator.reset();
    elevator.setFloor(2);
    
    setTimeout(() => {
        elevator.pressButton(6);
        console.log('Pressed button 6');
    }, 100);
    
    setTimeout(() => {
        elevator.pressButton(1);
        console.log('Pressed button 1');
        console.log('Queue should be: [6, 1]');
    }, 200);
}

/**
 * Test Scenario 3: From floor 2, press buttons 5, 1, and 6
 * Expected: Should go 2→5→6→1
 * Requirement ③: 現在階が2階の時、5、1、6の順にボタンを押下すると2階⇒5階⇒6階⇒1階
 */
function runTestScenario3() {
    console.log('=== Running Test Scenario 3 ===');
    console.log('Starting from floor 2, pressing buttons 5, 1, and 6');
    console.log('Expected behavior: 2 → 5 → 6 → 1');
    
    const elevator = elevators[2];
    elevator.reset();
    elevator.setFloor(2);
    
    setTimeout(() => {
        elevator.pressButton(5);
        console.log('Pressed button 5');
    }, 100);
    
    setTimeout(() => {
        elevator.pressButton(1);
        console.log('Pressed button 1');
    }, 200);
    
    setTimeout(() => {
        elevator.pressButton(6);
        console.log('Pressed button 6');
        console.log('Queue should be: [5, 1, 6]');
    }, 300);
}

/**
 * Test Scenario for Requirement ④: Current floor selection
 * Tests the 200ms flash behavior when current floor button is pressed
 */
function testCurrentFloorSelection() {
    console.log('=== Testing Current Floor Selection (Requirement ④) ===');
    
    const elevator = elevators[3];
    elevator.reset();
    elevator.setFloor(3);
    
    setTimeout(() => {
        console.log('Pressing current floor button (3) - should flash yellow for 200ms');
        elevator.pressButton(3);
    }, 500);
}

/**
 * Test Scenario for Requirement ⑤: Direction arrows
 * Tests the arrow display during movement
 */
function testDirectionArrows() {
    console.log('=== Testing Direction Arrows (Requirement ⑤) ===');
    
    const elevator = elevators[4];
    elevator.reset();
    elevator.setFloor(4);
    
    setTimeout(() => {
        console.log('From floor 4, pressing 6 and 3 - should show ↑ then ↓ arrows');
        elevator.pressButton(6);
        elevator.pressButton(3);
    }, 500);
}

/**
 * Resets all elevators to their initial state
 */
function resetAllElevators() {
    console.log('=== Resetting All Elevators ===');
    elevators.forEach(elevator => {
        elevator.reset();
    });
    console.log('All elevators reset to floor 1');
}

/**
 * Runs all test scenarios automatically with delays
 */
function runAllTestScenarios() {
    console.log('=== Running All Test Scenarios ===');
    
    resetAllElevators();
    
    setTimeout(() => runTestScenario1(), 1000);
    setTimeout(() => runTestScenario2(), 3000);
    setTimeout(() => runTestScenario3(), 5000);
    setTimeout(() => testCurrentFloorSelection(), 7000);
    setTimeout(() => testDirectionArrows(), 9000);
}

/**
 * Gets status of all elevators (useful for debugging)
 * @returns {Array} Array of status objects for all elevators
 */
function getAllElevatorsStatus() {
    return elevators.map(elevator => elevator.getStatus());
}

/**
 * Utility function to log current status of all elevators
 */
function logAllStatus() {
    console.log('=== Current Status of All Elevators ===');
    const statuses = getAllElevatorsStatus();
    statuses.forEach(status => {
        console.log(`Elevator ${status.id}: Floor ${status.currentFloor}, Moving: ${status.isMoving}, Queue: [${status.queue.join(', ')}]`);
    });
}

/**
 * Demo function that showcases various elevator behaviors
 */
function runDemo() {
    console.log('=== Running Comprehensive Demo ===');
    
    resetAllElevators();
    
    // Demo 1: Simple movement
    setTimeout(() => {
        console.log('Demo 1: Simple upward movement');
        elevators[0].pressButton(5);
    }, 1000);
    
    // Demo 2: Multiple destinations
    setTimeout(() => {
        console.log('Demo 2: Multiple destinations');
        elevators[1].setFloor(3);
        elevators[1].pressButton(6);
        elevators[1].pressButton(2);
        elevators[1].pressButton(4);
    }, 3000);
    
    // Demo 3: Current floor selection
    setTimeout(() => {
        console.log('Demo 3: Current floor selection (should flash)');
        elevators[2].setFloor(4);
        elevators[2].pressButton(4);
    }, 5000);
    
    // Demo 4: Complex movement pattern
    setTimeout(() => {
        console.log('Demo 4: Complex movement pattern');
        elevators[3].setFloor(2);
        elevators[3].pressButton(6);
        elevators[3].pressButton(1);
        elevators[3].pressButton(5);
        elevators[3].pressButton(3);
    }, 7000);
    
    // Demo 5: All elevators moving simultaneously
    setTimeout(() => {
        console.log('Demo 5: All elevators moving simultaneously');
        elevators.forEach((elevator, index) => {
            elevator.setFloor(index + 1);
            elevator.pressButton(6 - index);
        });
    }, 10000);
}

/**
 * Keyboard shortcuts for testing (for development)
 */
document.addEventListener('keydown', function(event) {
    // Only activate shortcuts if not typing in an input field
    if (event.target.tagName.toLowerCase() !== 'input') {
        switch(event.key) {
            case '1':
                runTestScenario1();
                break;
            case '2':
                runTestScenario2();
                break;
            case '3':
                runTestScenario3();
                break;
            case 'r':
            case 'R':
                resetAllElevators();
                break;
            case 'd':
            case 'D':
                runDemo();
                break;
            case 's':
            case 'S':
                logAllStatus();
                break;
            case 'a':
            case 'A':
                runAllTestScenarios();
                break;
        }
    }
});

/**
 * Performance monitoring functions
 */
let performanceMetrics = {
    buttonPresses: 0,
    movements: 0,
    completedJourneys: 0,
    startTime: Date.now()
};

/**
 * Updates performance metrics
 * @param {string} action - The action that occurred
 */
function updateMetrics(action) {
    switch(action) {
        case 'buttonPress':
            performanceMetrics.buttonPresses++;
            break;
        case 'movement':
            performanceMetrics.movements++;
            break;
        case 'journeyComplete':
            performanceMetrics.completedJourneys++;
            break;
    }
}

/**
 * Gets performance statistics
 * @returns {Object} Performance metrics object
 */
function getPerformanceStats() {
    const runtime = (Date.now() - performanceMetrics.startTime) / 1000;
    return {
        ...performanceMetrics,
        runtime: `${runtime.toFixed(1)}s`,
        averageMovementsPerJourney: performanceMetrics.completedJourneys > 0 
            ? (performanceMetrics.movements / performanceMetrics.completedJourneys).toFixed(2)
            : 0
    };
}

/**
 * Advanced test function that validates all requirements
 */
function validateAllRequirements() {
    console.log('=== Validating All Requirements ===');
    
    const tests = [
        {
            name: 'Requirement ①: 1階→6,4押下',
            test: () => {
                const elevator = elevators[0];
                elevator.reset();
                elevator.setFloor(1);
                return new Promise(resolve => {
                    let steps = [];
                    const originalMoveOneFloor = elevator.moveOneFloor.bind(elevator);
                    elevator.moveOneFloor = function() {
                        steps.push(this.currentFloor);
                        originalMoveOneFloor();
                    };
                    
                    elevator.pressButton(6);
                    elevator.pressButton(4);
                    
                    setTimeout(() => {
                        // Should visit floors in order: 1→2→3→4→5→6→5→4
                        const expected = [1,2,3,4,5,6,5,4];
                        resolve({
                            passed: JSON.stringify(steps.slice(0, expected.length)) === JSON.stringify(expected),
                            actual: steps,
                            expected: expected
                        });
                    }, 9000);
                });
            }
        },
        {
            name: 'Requirement ②: 2階→6,1押下',
            test: () => {
                const elevator = elevators[1];
                elevator.reset();
                elevator.setFloor(2);
                return new Promise(resolve => {
                    let destinations = [];
                    const originalStartMovement = elevator.startMovement.bind(elevator);
                    elevator.startMovement = function() {
                        if (this.queue.length > 0) {
                            destinations.push(this.queue[0]);
                        }
                        originalStartMovement();
                    };
                    
                    elevator.pressButton(6);
                    elevator.pressButton(1);
                    
                    setTimeout(() => {
                        resolve({
                            passed: JSON.stringify(destinations) === JSON.stringify([6, 1]),
                            actual: destinations,
                            expected: [6, 1]
                        });
                    }, 100);
                });
            }
        }
    ];
    
    // Run tests sequentially
    let testIndex = 0;
    function runNextTest() {
        if (testIndex < tests.length) {
            const test = tests[testIndex];
            console.log(`Running: ${test.name}`);
            test.test().then(result => {
                console.log(`${test.name}: ${result.passed ? 'PASSED' : 'FAILED'}`);
                if (!result.passed) {
                    console.log(`Expected: ${JSON.stringify(result.expected)}`);
                    console.log(`Actual: ${JSON.stringify(result.actual)}`);
                }
                testIndex++;
                setTimeout(runNextTest, 1000);
            });
        } else {
            console.log('All requirement validation tests completed');
        }
    }
    
    runNextTest();
}

// Export functions for global access (if needed)
window.elevatorApp = {
    elevators,
    runTestScenario1,
    runTestScenario2,
    runTestScenario3,
    testCurrentFloorSelection,
    testDirectionArrows,
    resetAllElevators,
    runAllTestScenarios,
    runDemo,
    getAllElevatorsStatus,
    logAllStatus,
    getPerformanceStats,
    validateAllRequirements
};

console.log('Elevator application loaded. Available keyboard shortcuts:');
console.log('1, 2, 3 - Run test scenarios');
console.log('R - Reset all elevators');
console.log('D - Run demo');
console.log('S - Show status');
console.log('A - Run all test scenarios');

// Initialize performance tracking
performanceMetrics.startTime = Date.now();