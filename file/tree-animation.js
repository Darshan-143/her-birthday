"use strict";

const treeCanvas = document.getElementById("love-tree");
const treeButton = document.getElementById("tree-grow");
const treePrompt = document.getElementById("tree-prompt");
const treeStatus = document.getElementById("tree-status");

const treeOptions = {
    seed: {
        x: 535,
        color: "rgb(190, 26, 37)",
        scale: 2
    },
    branch: [
        [535, 680, 570, 250, 500, 200, 30, 100, [
            [540, 500, 455, 417, 340, 400, 13, 100, [
                [450, 435, 434, 430, 394, 395, 2, 40]
            ]],
            [550, 445, 600, 356, 680, 345, 12, 100, [
                [578, 400, 648, 409, 661, 426, 3, 80]
            ]],
            [539, 281, 537, 248, 534, 217, 3, 40],
            [546, 397, 413, 247, 328, 244, 9, 80, [
                [427, 286, 383, 253, 371, 205, 2, 40],
                [498, 345, 435, 315, 395, 330, 4, 60]
            ]],
            [546, 357, 608, 252, 678, 221, 6, 100, [
                [590, 293, 646, 277, 648, 271, 2, 80]
            ]]
        ]]
    ],
    bloom: {
        num: 700,
        width: 1080,
        height: 650
    },
    footer: {
        width: 1200,
        height: 5,
        speed: 10
    }
};

let tree = createTree();
let animating = false;

treeButton.addEventListener("click", async () => {
    if (animating) {
        return;
    }

    animating = true;
    treeButton.disabled = true;
    treeButton.textContent = "Growing with love…";
    treePrompt.hidden = true;
    treeStatus.textContent = "Watch this little wish bloom.";
    document.dispatchEvent(new Event("birthday:celebrate"));

    try {
        tree = createTree();
        await growTree(tree);
        treeButton.disabled = false;
        treeButton.textContent = "Let it bloom again";
        treeStatus.textContent = "A little love, still growing.";
    } catch (error) {
        console.error("The birthday tree animation could not finish.", error);
        treeButton.disabled = false;
        treeButton.textContent = "Try blooming again";
        treePrompt.hidden = false;
        treeStatus.textContent = "The tree paused. Tap to try again.";
    } finally {
        animating = false;
    }
});

function createTree() {
    const context = treeCanvas.getContext("2d");
    context.clearRect(0, 0, treeCanvas.width, treeCanvas.height);

    const instance = new Tree(treeCanvas, treeCanvas.width, treeCanvas.height, treeOptions);
    instance.seed.drawText = () => {};
    instance.seed.draw();
    return instance;
}

async function growTree(instance) {
    const frameDelay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 10;

    while (instance.seed.canScale()) {
        instance.seed.scale(0.95);
        await pause(frameDelay);
    }

    while (instance.seed.canMove()) {
        instance.seed.move(0, 2);
        instance.footer.draw();
        await pause(frameDelay);
    }

    do {
        instance.grow();
        await pause(frameDelay);
    } while (instance.canGrow());

    do {
        instance.flower(2);
        await pause(frameDelay);
    } while (instance.canFlower());
}

function pause(milliseconds) {
    return new Promise((resolve) => window.setTimeout(resolve, milliseconds));
}
