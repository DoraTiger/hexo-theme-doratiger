"use strict";

// Hexo's Minimist arguments can contain booleans or strings for the same flag.
// Return a copy so a theme command never changes Hexo's global arguments.
function booleanOptions(options, flags) {
    const parsed = { ...options };
    for (const flag of flags) {
        const names = Array.isArray(flag) ? flag : [flag];
        const key = names[0];
        let value;
        for (const name of names) {
            const raw = options[name];
            if (raw === undefined) continue;
            const input = typeof raw === "string" ? raw.toLowerCase() : raw;
            if (input !== true && input !== false && input !== "true" && input !== "false") {
                throw new TypeError(`--${key} must be true or false`);
            }
            const enabled = input === true || input === "true";
            if (value !== undefined && enabled !== value) {
                throw new TypeError(`Conflicting values for --${key}`);
            }
            value = enabled;
        }
        if (value !== undefined) parsed[key] = value;
    }
    return parsed;
}

module.exports = { booleanOptions };
