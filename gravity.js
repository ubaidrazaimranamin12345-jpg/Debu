// Matter.js Gravity Implementation

const initGravity = () => {
    // Check if Matter is loaded
    if (typeof Matter === 'undefined') {
        console.error("Matter.js not loaded");
        return;
    }

    // Module aliases
    const Engine = Matter.Engine,
        Render = Matter.Render,
        Runner = Matter.Runner,
        Bodies = Matter.Bodies,
        Composite = Matter.Composite,
        Mouse = Matter.Mouse,
        MouseConstraint = Matter.MouseConstraint,
        Events = Matter.Events;

    // Create an engine
    const engine = Engine.create();
    const world = engine.world;

    // Create a renderer
    const container = document.getElementById('canvas-container');
    const render = Render.create({
        element: container,
        engine: engine,
        options: {
            width: window.innerWidth,
            height: window.innerHeight,
            wireframes: false,
            background: 'transparent',
            pixelRatio: window.devicePixelRatio
        }
    });

    // Create bodies
    const shapes = [];
    const colors = ['#6c5ce7', '#a29bfe', '#fdcb6e', '#ffeaa7', '#fab1a0'];

    // Create random blocks
    for (let i = 0; i < 20; i++) {
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * -500; // Start above screen
        const w = 40 + Math.random() * 60;
        const h = 40 + Math.random() * 60;
        const color = colors[Math.floor(Math.random() * colors.length)];

        shapes.push(
            Bodies.rectangle(x, y, w, h, {
                render: { fillStyle: color, strokeStyle: '#fff', lineWidth: 2 },
                restitution: 0.6
            })
        );
    }

    // Walls
    const createWalls = () => {
        const wallOptions = { isStatic: true, render: { visible: false } };
        return [
            Bodies.rectangle(window.innerWidth / 2, window.innerHeight + 25, window.innerWidth, 50, wallOptions), // Bottom
            Bodies.rectangle(window.innerWidth / 2, -25, window.innerWidth, 50, wallOptions), // Top
            Bodies.rectangle(window.innerWidth + 25, window.innerHeight / 2, 50, window.innerHeight, wallOptions), // Right
            Bodies.rectangle(-25, window.innerHeight / 2, 50, window.innerHeight, wallOptions) // Left
        ];
    };

    let walls = createWalls();
    Composite.add(world, [...shapes, ...walls]);

    // Mouse Interaction
    const mouse = Mouse.create(render.canvas);
    const mouseConstraint = MouseConstraint.create(engine, {
        mouse: mouse,
        constraint: {
            stiffness: 0.2,
            render: { visible: false }
        }
    });
    Composite.add(world, mouseConstraint);

    // Keep the mouse in sync with rendering
    render.mouse = mouse;

    // Run the renderer
    Render.run(render);

    // Create runner
    const runner = Runner.create();
    Runner.run(runner, engine);

    // Resize Handler
    window.addEventListener('resize', () => {
        render.bounds.max.x = window.innerWidth;
        render.bounds.max.y = window.innerHeight;
        render.options.width = window.innerWidth;
        render.options.height = window.innerHeight;
        render.canvas.width = window.innerWidth;
        render.canvas.height = window.innerHeight;

        // Remove old walls and add new ones
        Composite.remove(world, walls);
        walls = createWalls();
        Composite.add(world, walls);
    });

    // Load settings from storage
    const loadSettings = () => {
        const gravityEffect = localStorage.getItem('gravityEnabled');
        if (gravityEffect === 'false') {
            engine.gravity.y = 0;
        } else {
            const strength = parseFloat(localStorage.getItem('gravityStrength') || '1');
            engine.gravity.y = strength;
        }
    };
    loadSettings();

    // Expose control functions globally if needed
    window.updateGravity = (val) => {
        engine.gravity.y = val;
    };
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initGravity);
