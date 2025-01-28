const processData = (data) => {
    const n = data.length;
    let arr = [];

    // Store the (number, string, index) in array
    for (let i = 0; i < n; i++) {
        const [num, str] = data[i];
        arr.push({ num: parseInt(num), str, index: i });
    }

    // Sorting by number, then by index for stability
    arr.sort((a, b) => {
        if (a.num === b.num) return a.index - b.index;
        return a.num - b.num;
    });

    // Preparing output
    let output = [];
    for (let i = 0; i < n; i++) {
        if (i < n / 2) output.push("-");
        else output.push(arr[i].str);
    }

    return output;
};

export default processData;
