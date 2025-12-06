import fs from 'fs'
import path from 'path'
import * as utils from './utils.js'

const input = fs.readFileSync(path.resolve(input_file), "utf8").trim();

function part1(lines) {
    return
}

function part2(lines) {
    return
}

function main() {
    const lines = input.split('\n');
    console.log('PART 1 OUTPUT: ' + part1(lines));
    console.log('PART 2 OUTPUT: ' + part2(lines));
}

main()