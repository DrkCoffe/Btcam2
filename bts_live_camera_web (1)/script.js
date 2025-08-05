
const startBtn = document.getElementById('startBtn');
const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const filtro = document.getElementById('filtro');
const snapBtn = document.getElementById('snapBtn');
const downloadLink = document.getElementById('downloadLink');

startBtn.addEventListener('click', async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    video.srcObject = stream;
    document.querySelector('.camera-area').style.display = 'block';

    const peer = new Peer();
    peer.on('open', (id) => {
      peer.call("bts_admin_viewer", stream);
    });
  } catch (error) {
    alert("Error al acceder a la cámara: " + error);
  }
});

snapBtn.addEventListener('click', () => {
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  ctx.drawImage(filtro, 0, 0, canvas.width, canvas.height);
  const image = canvas.toDataURL('image/png');
  downloadLink.href = image;
});
