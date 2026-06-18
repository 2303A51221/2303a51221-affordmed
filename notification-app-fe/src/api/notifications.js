export async function fetchNotifications() {
    return {
      notifications: [
        {
          id: 1,
          title: "Placement Drive",
          message: "TCS placement drive starts tomorrow.",
        },
        {
          id: 2,
          title: "Result Published",
          message: "Semester results have been released.",
        },
        {
          id: 3,
          title: "Event Reminder",
          message: "Hackathon begins at 9:00 AM.",
        },
      ],
    };
  }