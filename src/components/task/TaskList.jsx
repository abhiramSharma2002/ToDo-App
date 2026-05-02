import { useTasks } from "../../context/TaskContext";
import TaskCard from "./TaskCard";
import {
  DragDropContext,
  Droppable,
  Draggable,
} from "@hello-pangea/dnd";

export default function TaskList() {
  const { filteredTasks, updateTask } = useTasks();

  const columns = {
    todo: filteredTasks.filter((t) => t.status === "todo"),
    progress: filteredTasks.filter((t) => t.status === "progress"),
    done: filteredTasks.filter((t) => t.status === "done"),
  };

  const isEmpty =
    !columns.todo.length &&
    !columns.progress.length &&
    !columns.done.length;

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const { draggableId, destination } = result;

    updateTask(draggableId, {
      status: destination.droppableId,
    });
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      
      {/* 🔥 EMPTY STATE */}
      {isEmpty && (
        <div className="flex flex-col items-center justify-center py-24 text-center text-gray-400">
          <div className="text-6xl mb-4">📭</div>
          <h2 className="text-xl font-semibold text-white">
            No tasks yet
          </h2>
          <p className="text-sm mt-1">
            Start by adding your first task
          </p>
        </div>
      )}

      {/* 🔥 KANBAN BOARD */}
      {!isEmpty && (
        <div className="grid md:grid-cols-3 gap-6">

          {Object.entries(columns).map(([colId, colTasks]) => (
            <Droppable droppableId={colId} key={colId}>
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className="bg-[#111] border border-gray-800 p-4 rounded-xl min-h-[350px] transition hover:border-blue-500/40"
                >
                  {/* Column Header */}
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-semibold capitalize text-gray-300">
                      {colId}
                    </h2>
                    <span className="text-xs text-gray-500">
                      {colTasks.length}
                    </span>
                  </div>

                  {/* Tasks */}
                  <div className="space-y-3">
                    {colTasks.map((task, index) => (
                      <Draggable
                        draggableId={task.id}
                        index={index}
                        key={task.id}
                      >
                        {(provided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className="transition-transform"
                          >
                            <TaskCard task={task} />
                          </div>
                        )}
                      </Draggable>
                    ))}
                  </div>

                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          ))}

        </div>
      )}

    </DragDropContext>
  );
}