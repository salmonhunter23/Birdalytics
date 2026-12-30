const sequelize = require('../config/database');
const { User, Birdboxes } = require('../models');

async function main() {
    const password = process.env.DEMO_PASSWORD;
    if (!password || password.length < 12) {
        throw new Error('Set DEMO_PASSWORD to a unique local demo password of at least 12 characters.');
    }
    await sequelize.authenticate();
    const [user, created] = await User.findOrCreate({
        where: { username: 'demo' },
        defaults: { email: 'demo@example.invalid', password }
    });
    if (!created) throw new Error('The demo account already exists. Do not overwrite its credentials.');
    await Birdboxes.findOrCreate({
        where: { name: 'Demo Camera 1' },
        defaults: { location_name: 'Synthetic demonstration only', latitude: 39.0, longitude: -98.0, field_notes: 'Fictional sample camera; not a real monitoring site.' }
    });
    console.log('Created local demo account and synthetic camera.');
}

main().catch(err => { console.error('Demo initialization failed:', err.name); process.exitCode = 1; }).finally(() => sequelize.close());
