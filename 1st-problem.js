function matchWinner(teamAGoals, teamBGoals) {
    // Check for valid number inputs

       if (typeof teamAGoals !== 'number' || typeof teamBGoals !== 'number' ||
         isNaN(teamAGoals) || isNaN(teamBGoals)) {
         return "Invalid";
    }

          if (teamAGoals > teamBGoals) {
              return "Team A Won";
       } else if (teamBGoals > teamAGoals) {
              return "Team B Won";
       } else {
              return "Draw";
    }
}