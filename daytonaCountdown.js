import FlipDown from "./flipdown.js";
import cupSchedule from "./cupSchedule.js";
import { getNextRace } from "./script.js";

const flipdownWrapper = document.querySelector(".flipdown-wrapper");
const nextDaytona500Obj = cupSchedule[0];

const isDaytona500Next = getNextRace(cupSchedule).raceName === "Daytona 500";

// a date obj for the start date/time
const nextDaytona500DateTime = new Date(
  nextDaytona500Obj.date + " " + nextDaytona500Obj.time,
);

// flipdown needs it in UNIX time
const daytonaUnixTime = nextDaytona500DateTime.getTime() / 1000;

// if the 500 is next and more than a week away
if (isDaytona500Next && (await is500MoreThanWeekAway())) {
  new FlipDown(daytonaUnixTime).start();
  flipdownWrapper.style.visibility = "visible";
  document.body.style.overflow = "hidden";
}

async function is500MoreThanWeekAway() {
  const raceWeather = await nextDaytona500Obj.getRaceDayWeather();
  const msg = await raceWeather.msg;
  // it only returns a msg if the race is more than a week away
  if (msg) {
    return true;
  } else {
    return false;
  }
}
