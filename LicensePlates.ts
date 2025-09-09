/**
 * You work for the DMV; you have a specific, sequential way of generating new license plate numbers:
 *
 * Each license plate number has 6 alphanumeric characters. The numbers always come before the letters.
 *
 * The first plate number is 000000, followed by 000001... 
 * When you arrive at 999999, the next entry would be 00000A, Followed by 00001A... 
 * When you arrive at 99999A, the next entry is 00000B, Followed by 00001B...
 * After following the pattern to 99999Z, the next in the sequence would be 0000AA...
 *
 * When 9999AA is reached, the next in the series would be 0000AB...0001AB
 * When 9999AB is reached, the next in the series would be 0000AC...0001AC
 * When 9999AZ is reached, the next in the series would be 0000BA...0001BA
 * When 9999ZZ is reached, the next in the series would be 000AAA...001AAA
 *
 * And so on untill the sequence completes with ZZZZZZ.
 *
 * So the pattern overview looks a bit like this:
 *
 * 000000
 * 000001
 * ...
 * 999999
 * 00000A
 * 00001A
 * ...
 * 99999A
 * 00000B
 * 00001B
 * ...
 * 99999Z
 * 0000AA
 * 0001AA
 * ...
 * 9999AA
 * 0000AB
 * 0001AB
 * ...
 * 9999AB
 * 0000AC
 * 0001AC
 * ...
 * 9999AZ
 * 0000BA
 * 0001BA
 * ...
 * 9999BZ
 * 0000CA
 * 0001CA
 * ...
 * 9999ZZ
 * 000AAA
 * 001AAA
 * ...
 * 999AAA
 * 000AAB
 * 001AAB
 * ...
 * 999AAZ
 * 000ABA
 * ...
 * ZZZZZZ
 *
 *
 * The goal is to write the most efficient function that can return the nth element in this sequence. 
 * */

const CHAR_CODE_A = 65; // 65 is 'A' in the CharCode table

export const getNthLicencePlate = (n: number): string => {
    if (n < 0) {
        throw new Error('n must be non-negative');
    }
    // no roman letters
    if (n < 1000000) {
        return `${n}`.padStart(6, '0');
    }

    // Calculate which "group" we're in based on number of letters at the end
    let remainingN = n;
    let numLetters = 0;

    // Find which group (0 letters, 1 letter, 2 letters, ...)
    while (true) {
        const numNumbers = 6 - numLetters;
        const currentGroupSize = Math.pow(10, numNumbers) * Math.pow(26, numLetters);
        if (remainingN < currentGroupSize) { // the index is located in the current group
            break;
        }

        remainingN -= currentGroupSize; // update the remainingN to proceed with the next group on next loop
        numLetters++;
    }
    const numNumbers = 6 - numLetters;


    const result: string[] = new Array(6).fill('0');
    let temp = remainingN;
    // Generate characters from left to right (lowest significant character first)
    // Roman Letters part
    for (let i = 5; i >= 6 - numLetters; i--) {
        const letterIndex = temp % 26;
        result[i] = String.fromCharCode(CHAR_CODE_A + letterIndex);
        temp = Math.floor(temp / 26);
    }

    // Digit part
    for (let i = numNumbers - 1; i >= 0; i--) {
        const digit = temp % 10;
        result[i] = `${digit}`;
        temp = Math.floor(temp / 10);
    }

    return result.join('');
}