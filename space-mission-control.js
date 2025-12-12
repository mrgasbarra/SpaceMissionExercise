// Task 1: Declare The Task Array and The Interval ID

let oneTimeTasks = []; //empty arry to hold on time tasks.
let monitoringTaskId; //variables for continuous tasks.

// Task 2: Add One-Time Task Function
function addOneTimeTask(func, delay) {
	let oneTimeTask = { function: func, delay: delay }; //declare oneTimeTask as a function and it's delay.
	oneTimeTasks.push({ func, delay }); //push the task to the array.
}

// Task 3: Run One-Time Tasks Function
function runOneTimeTasks() {
	oneTimeTasks.forEach(oneTimeTask => { //iterates over the oneTimeTask
		setTimeout(oneTimeTask.func, oneTimeTask.delay); //schedules each task accord to its delay
	});
}

// Task 4: Start Monitoring Function
function startMonitoring() {
	monitoringTaskId = setInterval(() => {

		console.log("System Check in progress"); //Log system check in progress message.

		const oxygenStatus = Math.random() * 100; //mock oxygen status
		const powerStatus = Math.random() > .5 ? "Online" : "Offline"; //mock power status
		const commStatus = Math.random() > .5 ? "Enabled" : "Disabled"; //mock comms status

		console.log(`Oxygen Status: ${oxygenStatus.toFixed(2)}% | Power Status: ${powerStatus} | Comm Status: ${commStatus}`);

	}, 2000
	);
}

// Task 5: Stop Monitoring Function
function stopMonitoring() {
	clearInterval(monitoringTaskId); //stop monitoring the system
}

// Task 6: Start Countdown Function
function startCountdown(duration) {
	let timer = duration; //declare a varierable for the duration of the countdown
	console.log(`Countdown Started: ${timer} seconds until liftoff!`); //log that the counterdown had started
	let countdownID = setInterval(() => { //set countdownID as the interval.
		timer--; //reduce time by 1 second each interval
		console.log(`T-Minus: ${timer} seconds`); //log the remainder
		if (timer <= 0) { //end countdown once timer hit zero
			console.log("We have liftoff"); //log liftoff message
			clearInterval(countdownID); //clear countdown interval timer
		}
	}, 1000
	);
}

// Task 7: Schedule Pre-Launch Activities and Launch
function scheduleMission() {

	addOneTimeTask(startMonitoring, 2000); //add monintoring system task
	addOneTimeTask(() => { stopMonitoring(); console.log("System Check Completed!") }, 8000); //add system check completion task
	addOneTimeTask(() => startCountdown(10), 10000); //add starting countdown tasks

	runOneTimeTasks(); //runs all the tasks
}
scheduleMission(); // Starts the mission.
