function loadGame(romName) {
  document.getElementById('games').style.display = 'none';
  document.getElementById('emulator').style.display = 'block';
  startEmulator(romName);
}

function backToMenu() {
  stopEmulator();
  document.getElementById('emulator').style.display = 'none';
  document.getElementById('games').style.display = 'block';
}

function resetGame() {
  restartEmulator();
}

function toggleFullScreen() {
  const canvas = document.getElementById('screen');
  if (!document.fullscreenElement) {
    canvas.requestFullscreen().catch(err => console.log(err));
  } else {
    document.exitFullscreen();
  }
}
