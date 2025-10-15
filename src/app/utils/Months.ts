export const getMonthsFromCurrent = () => {
  const months = [
    { value: "January", label: "Janvier" },
    { value: "February", label: "Février" },
    { value: "March", label: "Mars" },
    { value: "April", label: "Avril" },
    { value: "May", label: "Mai" },
    { value: "June", label: "Juin" },
    { value: "July", label: "Juillet" },
    { value: "August", label: "Août" },
    { value: "September", label: "Septembre" },
    { value: "October", label: "Octobre" },
    { value: "November", label: "Novembre" },
    { value: "December", label: "Décembre" },
  ];

  const currentDate = new Date();
  const currentMonthIndex = currentDate.getMonth(); // Month index (0-11)

  // If current month is December, return all months
  if (currentMonthIndex === 11) {
    return months;
  }

  // Calculate start index for remaining months
  const startMonthIndex = currentMonthIndex + 1;

  // Create array of remaining months starting from startMonthIndex
  const remainingMonths = months.slice(startMonthIndex);

  return remainingMonths;
};

/**
 * get week days
 */
export const getWeekDays = () => {
  const weekdays = [
    { value: "Monday", label: "Lundi" },
    { value: "Tuesday", label: "Mardi" },
    { value: "Wednesday", label: "Mercredi" },
    { value: "Thursday", label: "Jeudi" },
    { value: "Friday", label: "Vendredi" },
  ];

  return weekdays;
};

export function formatISODate(isoDateString) {
  // Create a Date object from the ISO date string
  const date = new Date(isoDateString);

  // Extract date and time components
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are zero-based
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");

  // Format the date string as "YYYY-MM-DD HH:MM:SS"
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}
