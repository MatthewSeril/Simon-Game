
var buttonColors = ["red", "blue", "green", "yellow"];
var gamePattern = [];
var userClickedPattern = [];
var level = 0;
var started = false;

// Start game on first keypress
$(document).keypress(function() {
  if (!started) {
    nextSequence();
    started = true;
  }
});

// Generate next color in sequence
function nextSequence() {
  userClickedPattern = []; // reset user's clicks each level
  level++;
  $("#level-title").text("Level " + level); // show level

  var randomNumber = Math.floor(Math.random() * 4);
  var randomChosenColour = buttonColors[randomNumber];
  gamePattern.push(randomChosenColour);

  // Flash and play sound for the new color
  $("#" + randomChosenColour).addClass("pressed");
  setTimeout(function(){
    $("#" + randomChosenColour).removeClass("pressed");
  }, 100);

  playSound(randomChosenColour);
}

// Handle user clicks
$(".btn").click(function () {
  var userChosenColour = $(this).attr("id");
  userClickedPattern.push(userChosenColour);

  // Flash animation
  $(this).addClass("pressed");
  setTimeout(() => {
    $(this).removeClass("pressed");
  }, 100);

  // Play sound
  playSound(userChosenColour);

  // Check the user's answer
  checkAnswer(userClickedPattern.length - 1);
});

// Play sound function using switch-case
function playSound(color) {
  switch (color) {
    case "green":
      new Audio("sounds/green.mp3").play();
      break;
    case "blue":
      new Audio("sounds/blue.mp3").play();
      break;
    case "red":
      new Audio("sounds/red.mp3").play();
      break;
    case "yellow":
      new Audio("sounds/yellow.mp3").play();
      break;

      default:
      new Audio("sounds/wrong.mp3").play();
  }
}

// Check if user clicked the correct sequence
function checkAnswer(currentLevel) {
  if (userClickedPattern[currentLevel] === gamePattern[currentLevel]) {
    // If user finished sequence correctly, move to next level after 1 sec
    if (userClickedPattern.length === gamePattern.length) {
      setTimeout(function() {
        nextSequence();
      }, 1000);
    }
  } else {
    // Wrong click → game over
    playSound("wrong"); // optional: add a "wrong.mp3"
    $("body").addClass("game-over");
    setTimeout(() => $("body").removeClass("game-over"), 200);
    $("#level-title").text("Game Over! Press any key to restart");
    startOver();
  }
}

// Reset variables to restart game
function startOver() {
  level = 0;
  gamePattern = [];
  started = false;
}
