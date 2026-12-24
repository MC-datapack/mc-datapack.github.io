import { GIFEncoder, quantize, applyPalette } from "gifenc";

interface FrameItem {
    file: File;
    bitmap: ImageBitmap;
    previewUrl: string;
}

const frameInput = document.getElementById("frames") as HTMLInputElement;
const frameList = document.getElementById("frame_list") as HTMLElement;
const dropZone = document.getElementById("drop_zone") as HTMLElement;
const widthInput = document.getElementById("gif_width") as HTMLInputElement;
const heightInput = document.getElementById("gif_height") as HTMLInputElement;
const delayInput = document.getElementById("gif_delay") as HTMLInputElement;
const createButton = document.getElementById("create_gif") as HTMLButtonElement;
const downloadLink = document.getElementById("download_gif") as HTMLAnchorElement;
const statusElement = document.getElementById("gif_status") as HTMLElement;
const preview = document.getElementById("gif_preview") as HTMLImageElement;

const frames: FrameItem[] = [];

document.getElementById("back")?.addEventListener("click", () => {
    window.location.href = "../index.html";
});

async function addFiles(fileList: FileList | File[]) {
    const imageFiles = Array.from(fileList).filter(file => file.type.startsWith("image/"));

    for (const file of imageFiles) {
        try {
            const bitmap = await createImageBitmap(file);
            frames.push({
                file,
                bitmap,
                previewUrl: URL.createObjectURL(file)
            });
        } catch {
            console.error("Could not load image:", file.name);
        }
    }

    if (frames.length > 0) {
        widthInput.value = String(frames[0].bitmap.width);
        heightInput.value = String(frames[0].bitmap.height);
    }

    renderFrames();
}

function renderFrames() {
    frameList.replaceChildren();

    frames.forEach((frame, index) => {
        const item = document.createElement("div");
        item.className = "gif-frame";

        const image = document.createElement("img");
        image.src = frame.previewUrl;
        image.alt = frame.file.name;

        const remove = document.createElement("button");
        remove.className = "glass";
        remove.textContent = "×";
        remove.title = "Remove";
        remove.addEventListener("click", () => {
            URL.revokeObjectURL(frame.previewUrl);
            frame.bitmap.close();
            frames.splice(index, 1);
            renderFrames();
        });

        item.append(image, remove);
        frameList.append(item);
    });
}

frameInput.addEventListener("change", () => {
    if (frameInput.files) {
        void addFiles(frameInput.files);
    }
    frameInput.value = "";
});

dropZone.addEventListener("dragover", event => {
    event.preventDefault();
});

dropZone.addEventListener("drop", event => {
    event.preventDefault();
    if (event.dataTransfer?.files) {
        void addFiles(event.dataTransfer.files);
    }
});

async function nextFrame() {
    await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)));
}

createButton.addEventListener("click", async () => {
    if (frames.length === 0) {
        statusElement.textContent = await getTranslation("gif_no_frames");
        return;
    }

    const width = Math.min(4096, Math.max(1, Number(widthInput.value) || 640));
    const height = Math.min(4096, Math.max(1, Number(heightInput.value) || 360));
    const delay = Math.min(60000, Math.max(20, Number(delayInput.value) || 500));

    widthInput.value = String(width);
    heightInput.value = String(height);
    delayInput.value = String(delay);

    const processing = await getTranslation("gif_processing");
    createButton.disabled = true;
    downloadLink.hidden = true;
    preview.hidden = true;
    statusElement.textContent = processing;

    try {
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext("2d", { willReadFrequently: true });
        if (!context) throw new Error("Canvas 2D context unavailable");

        const gif = GIFEncoder();
        let palette: number[][] | undefined;

        for (let index = 0; index < frames.length; index++) {
            context.fillStyle = "#ffffff";
            context.fillRect(0, 0, width, height);

            const bitmap = frames[index].bitmap;
            const scale = Math.min(width / bitmap.width, height / bitmap.height);
            const drawWidth = bitmap.width * scale;
            const drawHeight = bitmap.height * scale;
            const left = (width - drawWidth) / 2;
            const top = (height - drawHeight) / 2;
            context.drawImage(bitmap, left, top, drawWidth, drawHeight);

            const rgba = context.getImageData(0, 0, width, height).data;
            palette ??= quantize(rgba, 256, { format: "rgba4444" });
            const indexed = applyPalette(rgba, palette, "rgba4444");

            gif.writeFrame(indexed, width, height, {
                palette,
                delay,
                repeat: 0
            });

            statusElement.textContent = `${processing} ${index + 1}/${frames.length}`;
            await nextFrame();
        }

        gif.finish();
        const bytes = gif.bytes();
        const buffer = new ArrayBuffer(bytes.byteLength);
        new Uint8Array(buffer).set(bytes);
        const blob = new Blob([buffer], { type: "image/gif" });
        const url = URL.createObjectURL(blob);

        preview.src = url;
        preview.hidden = false;
        downloadLink.href = url;
        downloadLink.download = "frames.gif";
        downloadLink.hidden = false;
        statusElement.textContent = "";
    } catch (error) {
        console.error(error);
        statusElement.textContent = error instanceof Error ? error.message : "GIF creation failed.";
    } finally {
        createButton.disabled = false;
    }
});
