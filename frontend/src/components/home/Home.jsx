import { Add } from "@mui/icons-material";
import { Box, Button, Container, Modal, TextField } from "@mui/material";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import dayjs from "dayjs";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import TaskDatePicker from "../../components/home/DatePicker";
import { useTasks } from "../../context/Taskcontext";
import FilterButton from "../common/FilterButton";
import NoTask from "./NoTask";
import TaskAgentRefiner from "./TaskAgentRefiner";
import TaskList from "./TaskList";

const Home = () => {
  const { tasks, addTask } = useTasks();
  const [newTask, setNewTask] = useState("");
  const [dueDate, setDueDate] = useState(null);
  const [dueTime, setDueTime] = useState(null);
  const [description, setDescription] = useState("");
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("all");

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setNewTask("");
    setDueDate(null);
    setDueTime(null);
    setDescription("");
  };

  const handleAddTask = async () => {
    if (newTask.trim()) {
      try {
        const formattedDueTime = dueTime
          ? dayjs(dueTime).format("HH:mm")
          : null;
        await addTask(newTask, dueDate, formattedDueTime, description);
        setNewTask("");
        setDueDate(null);
        setDueTime(null);
        setDescription("");
        setOpen(false);
        toast.success("Task created successfully!");
      } catch (error) {
        console.error("Error adding task:", error);
        toast.error("Failed to add task.");
      }
    } else {
      toast.error("Task title is required.");
    }
  };

  return (
    <div className="mt-10 pb-8">
      <div>
        <Toaster position="top-left" reverseOrder={false} />
      </div>
      <div className="flex justify-between items-center mb-2 xl:w-5/6">
        <Button
          onClick={handleOpen}
          variant="outlined"
          startIcon={<Add />}
          sx={{
            backgroundColor: "#81B29A",
            border: "none",
            color: "#3D405B",
            textTransform: "none",
            fontWeight: 600,
            px: 2,
            boxShadow: "0 4px 12px rgba(129, 178, 154, 0.35)",
            transition: "background-color 0.2s ease, box-shadow 0.2s ease",
            "&:hover": {
              backgroundColor: "#6fa388",
              border: "none",
              boxShadow: "0 6px 16px rgba(129, 178, 154, 0.45)",
            },
          }}
        >
          <p className="pr-1">New Task</p>
        </Button>
        <FilterButton
          filterValue={filter}
          handleFunction={(newFilter) => setFilter(newFilter)}
        />
      </div>

      <Modal open={open} onClose={handleClose}>
        <Container
          maxWidth="sm"
          style={{
            backgroundColor: "var(--bg-modal)",
            color: "var(--text-modal)",
            boxShadow: "0 20px 50px rgba(0,0,0,0.35)",
            maxHeight: "90vh",
            overflowY: "auto",
          }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-xl outline-none"
        >
          <div>
            <Box
              display="flex"
              flexDirection="column"
              gap="20px"
              padding="20px"
            >
              <h1 className="text-xl" style={{ color: "var(--text-modal)" }}>
                Add new task
              </h1>
              <section className="flex flex-col gap-5">
                <TextField
                  label="Task Title"
                  onChange={(e) => setNewTask(e.target.value)}
                  value={newTask}
                  fullWidth
                />
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <section className="flex w-full gap-3">
                    <TaskDatePicker onDateChange={(date) => setDueDate(date)} />
                    <TimePicker
                      label="Due Time"
                      value={dueTime}
                      onChange={(time) => setDueTime(time)}
                      renderInput={(params) => (
                        <TextField {...params} fullWidth />
                      )}
                    />
                  </section>
                </LocalizationProvider>
                <TextField
                  label="Description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  fullWidth
                  multiline
                  minRows={2}
                />
                <TaskAgentRefiner
                  title={newTask}
                  description={description}
                  onApply={({ title, description: nextDescription }) => {
                    setNewTask(title);
                    setDescription(nextDescription);
                  }}
                />
              </section>

              <Box
                display="flex"
                gap="10px"
                sx={{ flexDirection: { xs: "column", sm: "row" } }}
              >
                <Button
                  variant="contained"
                  onClick={handleAddTask}
                  sx={{
                    flexGrow: 1,
                    backgroundColor: "#81B29A",
                    textTransform: "none",
                    boxShadow: "none",
                    "&:hover": {
                      backgroundColor: "#6fa388",
                      boxShadow: "none",
                    },
                  }}
                >
                  Save
                </Button>
                <Button
                  variant="contained"
                  onClick={handleClose}
                  sx={{
                    flexGrow: 1,
                    backgroundColor: "#C46A64",
                    textTransform: "none",
                    boxShadow: "none",
                    "&:hover": {
                      backgroundColor: "#b55d58",
                      boxShadow: "none",
                    },
                  }}
                >
                  Cancel
                </Button>
              </Box>
            </Box>
          </div>
        </Container>
      </Modal>

      {tasks.length > 0 ? <TaskList filter={filter} /> : <NoTask />}
    </div>
  );
};

export default Home;
