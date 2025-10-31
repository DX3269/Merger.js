/**
 * Merges discontinuous time ranges within a given threshold.
 *
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */
const mergeTimeRanges = (ranges, threshold) => {
  // 1. Handle the edge case of an empty input array.
  if (!ranges || ranges.length === 0) {
    return [];
  }

  // 2. Sort the ranges based on their start time.
  const sortedRanges = ranges.slice().sort((a, b) => a[0] - b[0]);

  // 3. Initialize the merged list with the first range.
  const mergedRanges = [sortedRanges[0]];

  // 4. Iterate through the rest of the sorted ranges.
  for (let i = 1; i < sortedRanges.length; i++) {
    const currentRange = sortedRanges[i];
    const lastMergedRange = mergedRanges[mergedRanges.length - 1];

    const [lastStart, lastEnd] = lastMergedRange;
    const [currentStart, currentEnd] = currentRange;

    // 5. Check for merge conditions:
    // A) The ranges overlap directly (currentStart <= lastEnd)
    // B) The gap between them is within or equal to the threshold
    if (currentStart <= lastEnd || (currentStart - lastEnd) <= threshold) {
      lastMergedRange[1] = Math.max(lastEnd, currentEnd);
    } else {
      // 6. If no merge, push the current range as a new entry.
      mergedRanges.push(currentRange);
    }
  }

  return mergedRanges;
}

module.exports = {
  mergeTimeRanges
};
