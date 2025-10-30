// Database utility functions for Digital IPL

// User management functions
const createUser = async (userData) => {
  try {
    const user = await trickleCreateObject('user', userData);
    return user;
  } catch (error) {
    throw new Error('Failed to create user: ' + error.message);
  }
};

const getUser = async (userId) => {
  try {
    const user = await trickleGetObject('user', userId);
    return user;
  } catch (error) {
    throw new Error('Failed to get user: ' + error.message);
  }
};

const updateUserStats = async (userId, stats) => {
  try {
    const updatedUser = await trickleUpdateObject('user', userId, stats);
    return updatedUser;
  } catch (error) {
    throw new Error('Failed to update user stats: ' + error.message);
  }
};

// Team management functions
const createTeam = async (teamData) => {
  try {
    const team = await trickleCreateObject('team', teamData);
    return team;
  } catch (error) {
    throw new Error('Failed to create team: ' + error.message);
  }
};

const getTeam = async (teamId) => {
  try {
    const team = await trickleGetObject('team', teamId);
    return team;
  } catch (error) {
    throw new Error('Failed to get team: ' + error.message);
  }
};

const joinTeam = async (teamId, userId) => {
  try {
    const team = await getTeam(teamId);
    const currentMembers = team.objectData.members || [];
    
    if (currentMembers.includes(userId)) {
      throw new Error('User already in team');
    }
    
    if (currentMembers.length >= team.objectData.maxMembers) {
      throw new Error('Team is full');
    }
    
    const updatedMembers = [...currentMembers, userId];
    const updatedTeam = await trickleUpdateObject('team', teamId, {
      members: updatedMembers
    });
    
    // Update user's team ID
    await trickleUpdateObject('user', userId, { teamId });
    
    return updatedTeam;
  } catch (error) {
    throw new Error('Failed to join team: ' + error.message);
  }
};

// Tournament management functions
const getTournaments = async (limit = 50) => {
  try {
    const response = await trickleListObjects('tournament', limit, true);
    return response.items;
  } catch (error) {
    throw new Error('Failed to get tournaments: ' + error.message);
  }
};

const registerTeamForTournament = async (tournamentId, teamId) => {
  try {
    const tournament = await trickleGetObject('tournament', tournamentId);
    const currentRegistered = tournament.objectData.registeredTeams || 0;
    
    if (currentRegistered >= tournament.objectData.maxTeams) {
      throw new Error('Tournament is full');
    }
    
    if (tournament.objectData.status !== 'Registration Open') {
      throw new Error('Registration is closed');
    }
    
    const updatedTournament = await trickleUpdateObject('tournament', tournamentId, {
      registeredTeams: currentRegistered + 1
    });
    
    return updatedTournament;
  } catch (error) {
    throw new Error('Failed to register team: ' + error.message);
  }
};

// Match management functions
const createMatch = async (matchData) => {
  try {
    const match = await trickleCreateObject('match', matchData);
    return match;
  } catch (error) {
    throw new Error('Failed to create match: ' + error.message);
  }
};

const updateMatchResult = async (matchId, winnerId, score) => {
  try {
    const updatedMatch = await trickleUpdateObject('match', matchId, {
      winnerId,
      score,
      status: 'Completed'
    });
    return updatedMatch;
  } catch (error) {
    throw new Error('Failed to update match result: ' + error.message);
  }
};