const fs = require('fs');
const path = require('path');

function readFile(filePath) {
    try {
        const absolutePath = path.resolve(filePath);
        return fs.readFileSync(absolutePath, 'utf8');
    } catch (error) {
        throw new Error(`Failed to read file: ${filePath}. Error: ${error.message}`);
    }
}

function saveFile(filePath, content) {
    try {
        const absolutePath = path.resolve(filePath);
        const dir = path.dirname(absolutePath);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        fs.writeFileSync(absolutePath, content, 'utf8');
        return absolutePath;
    } catch (error) {
        throw new Error(`Failed to write file: ${filePath}. Error: ${error.message}`);
    }
}

module.exports = { readFile, saveFile };
