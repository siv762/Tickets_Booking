import Show from "../models/Show.js";

const startAutoUnlock = () => {
  setInterval(async () => {
    try {
      const now = new Date();

      const shows = await Show.find();

      for (let show of shows) {
        let updated = false;

        show.seats.forEach((seat) => {
          if (
            seat.isLocked &&
            seat.lockedAt &&
            now - seat.lockedAt > 5 * 60 * 1000 // 5 minutes
          ) {
            // 🔓 Unlock seat
            seat.isLocked = false;
            seat.lockedBy = null;
            seat.lockedAt = null;

            updated = true;
          }
        });

        if (updated) {
          await show.save();
          console.log(`Unlocked expired seats for show: ${show._id}`);
        }
      }

    } catch (error) {
      console.error("Auto Unlock Error:", error.message);
    }
  }, 60000); // runs every 1 minute
};

export default startAutoUnlock;