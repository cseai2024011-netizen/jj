function analyzeFairness(data, protectedAttr, target, positiveValue) {
  const groups = {};

  data.forEach((row) => {
    const group = row[protectedAttr];
    const outcome = row[target];

    if (!groups[group]) {
      groups[group] = { total: 0, positive: 0 };
    }

    groups[group].total++;

    if (outcome == positiveValue) {
      groups[group].positive++;
    }
  });

  const results = [];

  for (let g in groups) {
    const rate = groups[g].positive / groups[g].total;

    results.push({
      group: g,
      total: groups[g].total,
      positive: groups[g].positive,
      rate: rate.toFixed(3),
    });
  }

  // disparity ratio
  const rates = results.map((r) => r.rate);
  const max = Math.max(...rates);
  const min = Math.min(...rates);

  const disparity = (max / min).toFixed(2);

  return {
    groups: results,
    disparity,
  };
}

module.exports = { analyzeFairness };