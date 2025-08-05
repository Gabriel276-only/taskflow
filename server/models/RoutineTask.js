// models/RoutineTask.js

module.exports = (sequelize, DataTypes) => {
  const RoutineTask = sequelize.define('RoutineTask', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    routineId: { type: DataTypes.INTEGER, allowNull: false,  references: { model: 'Routines', key: 'id' }} ,
    userId: { type: DataTypes.INTEGER, allowNull: false },
    description: { type: DataTypes.STRING, allowNull: false },
    done: { type: DataTypes.BOOLEAN, defaultValue: false },
  });

  RoutineTask.associate = (models) => {
    RoutineTask.belongsTo(models.Routine, { foreignKey: 'routineId', as: 'routine' });
    RoutineTask.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
  };

  return RoutineTask;
};
