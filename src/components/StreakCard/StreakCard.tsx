import FlameGradient from "../icons/flame";
import ZapGradient from "../icons/zap";
interface streakCardProps {
  highestStreak: number;
  currentStreak: number;
  loading: boolean;
}
const StreakCard = ({
  highestStreak,
  currentStreak,
  loading,
}: streakCardProps) => {
  return (
    <div className="px-2 py-2 flex items-center justify-between text-foreground">
      <div className=" px-2 flex flex-col items-center gap-1">
        <div className="font-bold">Highest Streak</div>

        {loading ? (
          <div className="h-4 w-20 rounded bg-[var(--nest-card)] animate-pulse" />
        ) : (
          <div className="flex gap-1">
            {" "}
            <div>
              <FlameGradient active={highestStreak > 0} />
            </div>
            <div className="font-bold">{highestStreak}</div>
          </div>
        )}
      </div>
      {
        <div className="items-center flex flex-col gap-1">
          <div className="font-bold">Current Streak</div>
          {loading ? (
            <div className="h-4 w-20 rounded bg-[var(--nest-card)] animate-pulse" />
          ) : (
            <div className="flex gap-1 font-bold">
              <div>
                <ZapGradient active={currentStreak > 0} />
              </div>
              <div>{currentStreak}</div>
            </div>
          )}
        </div>
      }
    </div>
  );
};

export default StreakCard;
