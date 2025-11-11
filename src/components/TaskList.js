import React from "react";
import { Card, Badge, Button } from "react-bootstrap";
import { Edit3, Trash2 } from "lucide-react";

function TaskList({ tasks, updateStatus, deleteTask }) {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "danger";
      case "Medium":
        return "warning";
      case "Low":
        return "success";
      default:
        return "secondary";
    }
  };

  const getCardStyle = (status) => {
    if (status === "Done") {
      return {
        backgroundColor: "#D4EDDA", 
        border: "1px solid #A5D6A7",
        transition: "all 0.3s ease",
      };
    }
    return {
      backgroundColor: "#fff",
      border: "1px solid #eee",
      transition: "all 0.3s ease",
    };
  };

  const statusOptions = ["To Do", "In Progress", "Done"];

  return (
    <div className="d-flex flex-column gap-3">
      {tasks.length === 0 && (
        <p className="text-muted text-center">Belum ada tugas 💤</p>
      )}
      {tasks.map((task, index) => (
        <Card
          key={index}
          className={`border-0 shadow-sm px-3 py-2 rounded-4 task-item ${
            task.status === "Done" ? "completed-task" : ""
          }`}
          style={getCardStyle(task.status)}
        >
          <Card.Body className="d-flex justify-content-between align-items-center flex-wrap">
            <div>
              <h6 className="text-secondary mb-1">Task</h6>
              <h5
                className={`fw-semibold mb-0 ${
                  task.status === "Done" ? "text-success text-decoration-line-through" : ""
                }`}
              >
                {task.task}
              </h5>
            </div>

            <div>
              <h6 className="text-secondary mb-1">Priority</h6>
              <Badge bg={getPriorityColor(task.priority)} className="px-3 py-2">
                {task.priority}
              </Badge>
            </div>

            <div>
              <h6 className="text-secondary mb-1">Status</h6>
              <FormSelectStatus
                value={task.status}
                onChange={(e) => updateStatus(index, e.target.value)}
                options={statusOptions}
              />
            </div>

            <div className="d-flex align-items-center gap-3 mt-2 mt-md-0">
              
              <Button
                variant="link"
                className="p-0 text-danger"
                onClick={() => deleteTask(index)}
              >
                <Trash2 size={18} />
              </Button>
            </div>
          </Card.Body>
        </Card>
      ))}
    </div>
  );
}

function FormSelectStatus({ value, onChange, options }) {
  return (
    <select
      className="form-select form-select-sm rounded-pill"
      value={value}
      onChange={onChange}
    >
      {options.map((opt, i) => (
        <option key={i} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  );
}

export default TaskList;
