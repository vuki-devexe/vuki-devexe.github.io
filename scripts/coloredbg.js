const canvas = document.getElementById('gradient-canvas');
const ctx = canvas.getContext('2d');

// The full palette as an array
const palette = [
    [250, 162, 117], // Tangerine
    [255, 140, 97],  // Coral
    [206, 106, 133], // Rose
    [152, 82, 119],  // Berry
    [92, 55, 76]     // Mauve
];

let tick = 0;

function getShiftedColor(offset) {
    const t = (tick + offset) % palette.length;
    const index = Math.floor(t);
    const nextIndex = (index + 1) % palette.length;
    const ratio = t % 1;

    return [
        palette[index][0] * (1 - ratio) + palette[nextIndex][0] * ratio,
        palette[index][1] * (1 - ratio) + palette[nextIndex][1] * ratio,
        palette[index][2] * (1 - ratio) + palette[nextIndex][2] * ratio
    ];
}

function animate() {
    tick += 0.015;

    const w = canvas.width = Math.floor(window.innerWidth / 10);
    const h = canvas.height = Math.floor(window.innerHeight / 10);
    const imgData = ctx.createImageData(w, h);
    const data = imgData.data;

    const c1 = getShiftedColor(0); // Top Left
    const c2 = getShiftedColor(1); // Top Right
    const c3 = getShiftedColor(2); // Bottom Right
    const c4 = getShiftedColor(3); // Bottom Left
    const mid = getShiftedColor(4); // Center

    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            const i = (y * w + x) * 4;
            const u = x / (w - 1);
            const v = y / (h - 1);

            // Bilinear blend of the 4 shifting corners
            const r = (1 - v) * ((1 - u) * c1[0] + u * c2[0]) + v * ((1 - u) * c4[0] + u * c3[0]);
            const g = (1 - v) * ((1 - u) * c1[1] + u * c2[1]) + v * ((1 - u) * c4[1] + u * c3[1]);
            const b = (1 - v) * ((1 - u) * c1[2] + u * c2[2]) + v * ((1 - u) * c4[2] + u * c3[2]);

            // Blend in the shifting center point
            const dist = Math.sqrt(Math.pow(u - 0.5, 2) + Math.pow(v - 0.5, 2)) * 1.2;
            const centerWeight = Math.max(0, 1 - dist);

            data[i]     = (r * (1 - centerWeight)) + (mid[0] * centerWeight);
            data[i + 1] = (g * (1 - centerWeight)) + (mid[1] * centerWeight);
            data[i + 2] = (b * (1 - centerWeight)) + (mid[2] * centerWeight);
            data[i + 3] = 255;
        }
    }

    ctx.putImageData(imgData, 0, 0);
    requestAnimationFrame(animate);
}

animate();