module.exports = (sequelize, DataTypes) => {
  const TaskCompletion = sequelize.define('TaskCompletion', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    taskId: { type: DataTypes.INTEGER, allowNull: false },
    date: { type: DataTypes.DATEONLY, allowNull: false }, // só a data, sem hora
    completed: { type: DataTypes.BOOLEAN, defaultValue: false },
  });

  TaskCompletion.associate = (models) => {
    TaskCompletion.belongsTo(models.RoutineTask, { foreignKey: 'taskId', as: 'task' });
  };

  return TaskCompletion;
};
