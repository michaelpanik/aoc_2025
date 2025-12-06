/*
--- Day 3: Lobby ---You descend a short staircase, enter the surprisingly vast lobby, and are quickly cleared by the security checkpoint. When you get to the main elevators, however, you discover that each one has a red light above it: they're all offline.
"Sorry about that," an Elf apologizes as she tinkers with a nearby control panel. "Some kind of electrical surge seems to have fried them. I'll try to get them online soon."
You explain your need to get further underground. "Well, you could at least take the escalator down to the printing department, not that you'd get much further than that without the elevators working. That is, you could if the escalator weren't also offline."
"But, don't worry! It's not fried; it just needs power. Maybe you can get it running while I keep working on the elevators."
There are batteries nearby that can supply emergency power to the escalator for just such an occasion. The batteries are each labeled with their joltage rating, a value from 1 to 9. You make a note of their joltage ratings (your puzzle input). For example:
987654321111111
811111111111119
234234234234278
818181911112111

The batteries are arranged into banks; each line of digits in your input corresponds to a single bank of batteries. Within each bank, you need to turn on exactly two batteries; the joltage that the bank produces is equal to the number formed by the digits on the batteries you've turned on. For example, if you have a bank like 12345 and you turn on batteries 2 and 4, the bank would produce 24 jolts. (You cannot rearrange batteries.)
You'll need to find the largest possible joltage each bank can produce. In the above example:

In 987654321111111, you can make the largest joltage possible, 98, by turning on the first two batteries.
In 811111111111119, you can make the largest joltage possible by turning on the batteries labeled 8 and 9, producing 89 jolts.
In 234234234234278, you can make 78 by turning on the last two batteries (marked 7 and 8).
In 818181911112111, the largest joltage you can produce is 92.

The total output joltage is the sum of the maximum joltage from each bank, so in this example, the total output joltage is 98 + 89 + 78 + 92 = 357.
There are many batteries in front of you. Find the maximum joltage possible from each bank; what is the total output joltage?

--- Part Two ---
The escalator doesn't move. The Elf explains that it probably needs more joltage to overcome the static friction of the system and hits the big red "joltage limit safety override" button. You lose count of the number of times she needs to confirm "yes, I'm sure" and decorate the lobby a bit while you wait.

Now, you need to make the largest joltage by turning on exactly twelve batteries within each bank.

The joltage output for the bank is still the number formed by the digits of the batteries you've turned on; the only difference is that now there will be 12 digits in each bank's joltage output instead of two.

Consider again the example from before:

987654321111111
811111111111119
234234234234278
818181911112111
Now, the joltages are much larger:

In 987654321111111, the largest joltage can be found by turning on everything except some 1s at the end to produce 987654321111.
In the digit sequence 811111111111119, the largest joltage can be found by turning on everything except some 1s, producing 811111111119.
In 234234234234278, the largest joltage can be found by turning on everything except a 2 battery, a 3 battery, and another 2 battery near the start to produce 434234234278.
In 818181911112111, the joltage 888911112111 is produced by turning on everything except some 1s near the front.
                                                                           234234234234278
The total output joltage is now much larger: 987654321111 + 811111111119 + 434234234278 + 888911112111 = 3121910778619.
                                             987654321111 + 811111111119 + 343434234278 + 888911112111

What is the new total output joltage?


*/
const input_file = 'input/day_3.txt'
import fs from 'fs'
import path from 'path'
import * as utils from './utils.js'

const input = fs.readFileSync(path.resolve(input_file), "utf8").trim();

function part1(banks) {
    let topJolts = []

    for (let bank of banks) {
        const digits = bank.split('').map(s => parseInt(s))
        let top = [0, 0]
        for (let i = 0; i < digits.length; i++) {
            if (i === 0) {
                top[0] = digits[i]
                continue
            }

            if (i === digits.length - 1) {
                continue
            }

            if (digits[i] > top[0]) {
                top[0] = digits[i]
                continue
            }
        }
        const i = bank.indexOf(top[0])
        top[1] = digits.slice(i + 1).sort((a, b) => b - a)[0]
        topJolts.push(parseInt(top.join('')))
    }

    return utils.sum(topJolts)
}

function part2(banks) {
    let topJolts = [];

    for (let bank of banks) {
        const digits = bank.split('').map(s => parseInt(s));
        let n = digits.length - 12; // Number of digits to remove to leave 12 digits

        // Use a stack to construct the largest number while maintaining order
        const stack = [];
        for (let digit of digits) {
            while (n > 0 && stack.length > 0 && stack[stack.length - 1] < digit) {
                stack.pop();
                n--;
            }
            stack.push(digit);
        }

        // If there are still digits to remove, remove them from the end
        while (n > 0) {
            stack.pop();
            n--;
        }

        topJolts.push(parseInt(stack.join(''))); // Combine the remaining digits into a single number
    }

    return utils.sum(topJolts);
}

function main() {
    const lines = input.split('\n');
    //     const lines = `987654321111111
    // 811111111111119
    // 234234234234278
    // 818181911112111`.split('\n')

    console.log('PART 1 OUTPUT: ' + part1(lines));
    console.log('PART 2 OUTPUT: ' + part2(lines));
}

main()