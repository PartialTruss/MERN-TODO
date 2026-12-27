import { Box, Skeleton } from "@mui/material";

const TaskSkeleton = () => {
  return (
    <div>
      <li>
        <Box
          display="flex"
          alignItems="center"
          px="16px"
          sx={{ color: "var(--text-primary)" }}
          bgcolor="var(--bg-surface)"
          height="52px"
          width="83%"
          borderRadius="12px"
          justifyContent="space-between"
        >
          <Box display="flex" alignItems="center" gap="10px" width="60%">
            <Skeleton variant="circular" width={24} height={24} />
            <Skeleton variant="text" width="70%" height={24} />
          </Box>
          <Box display="flex" gap="10px">
            <Skeleton variant="rounded" width={72} height={28} />
            <Skeleton variant="circular" width={28} height={28} />
          </Box>
        </Box>
      </li>
    </div>
  );
};

export default TaskSkeleton;
