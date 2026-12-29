export function sortPerformances(performances) {
  return [...performances].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );
}