module.exports = (sequelize, DataTypes) => {
  const Routine = sequelize.define('Routine', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.STRING, allowNull: false },
    userId: { type: DataTypes.INTEGER, allowNull: false },
  });

  Routine.associate = (models) => {
    Routine.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
    Routine.hasMany(models.RoutineTask, { foreignKey: 'routineId', as: 'tasks', onDelete: 'CASCADE' });
  };

  return Routine;
};
