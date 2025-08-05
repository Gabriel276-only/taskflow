module.exports = {
  up: async (queryInterface, Sequelize) => {
    return queryInterface.addColumn('Routines', 'description', {
      type: Sequelize.STRING,
      allowNull: false,
    });
  },

  down: async (queryInterface, Sequelize) => {
    return queryInterface.removeColumn('Routines', 'description');
  },
};
