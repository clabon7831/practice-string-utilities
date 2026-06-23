export function cap(str) {
    if (!str || typeof str !== "string") {
        return "";
    }

    return str.charAt(0).toUpperCase() + str.slice(1);
}

export function reverse(str) {
    if (!str || typeof str !== "string") {
        return "";
    }

    return str.split("").reverse().join("");
}

export function contains(str, substr) {
    if (!str || !substr || typeof str !== "string" || typeof substr !== "string"g) {
        return false;
    }

    return str.includes(substr);

}

//export {
    //cap,
    //reverse,
    //contains
//};