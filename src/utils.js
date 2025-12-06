export const sum = (arr) => arr.reduce((a, c) => a + c, 0)

export const range = (start, end) => {
    const length = end - start + 1
    console.log(length)
    return Array.from({ length }, (_, i) => start + i)
}