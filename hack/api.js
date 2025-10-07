// Mock API for backend simulation
class CampusAPI {
    constructor() {
        this.baseURL = 'https://api.campussustainability.edu';
        this.mockData = {
            users: [
                { id: 1, name: 'EcoWarrior', points: 1250, level: 6 },
                { id: 2, name: 'GreenGuru', points: 980, level: 5 },
                { id: 3, name: 'NatureLover', points: 875, level: 4 }
            ],
            activities: [
                { id: 1, type: 'recycle', points: 10, co2Impact: 0.5 },
                { id: 2, type: 'bike', points: 20, co2Impact: 2.1 },
                { id: 3, type: 'plant', points: 50, co2Impact: 5.0 },
                { id: 4, type: 'energy', points: 15, co2Impact: 1.2 }
            ],
            challenges: [
                { id: 1, name: 'Recycle 5 items', target: 5, type: 'recycle', active: true },
                { id: 2, name: 'Bike 3 times', target: 3, type: 'bike', active: true }
            ]
        };
    }

    // Simulate API calls with promises
    async getLeaderboard(timeframe = 'weekly') {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve(this.mockData.users.sort((a, b) => b.points - a.points));
            }, 500);
        });
    }

    async submitActivity(userId, activityType) {
        return new Promise(resolve => {
            setTimeout(() => {
                const activity = this.mockData.activities.find(a => a.type === activityType);
                resolve({
                    success: true,
                    points: activity.points,
                    co2Impact: activity.co2Impact,
                    message: `Activity completed! +${activity.points} points`
                });
            }, 300);
        });
    }

    async getChallenges() {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve(this.mockData.challenges.filter(c => c.active));
            }, 200);
        });
    }

    async getAnalytics(timeframe = 'weekly') {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve({
                    totalUsers: 1247,
                    totalPoints: 15680,
                    co2Saved: 89.5,
                    activitiesCompleted: 156,
                    engagementRate: 78,
                    topActivity: 'recycling'
                });
            }, 400);
        });
    }

    async createChallenge(challengeData) {
        return new Promise(resolve => {
            setTimeout(() => {
                const newChallenge = {
                    id: Date.now(),
                    ...challengeData,
                    active: true,
                    createdAt: new Date()
                };
                this.mockData.challenges.push(newChallenge);
                resolve({ success: true, challenge: newChallenge });
            }, 300);
        });
    }

    async sendNotification(message, targetUsers = 'all') {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve({
                    success: true,
                    message: 'Notification sent successfully',
                    recipients: targetUsers === 'all' ? this.mockData.users.length : targetUsers.length
                });
            }, 200);
        });
    }
}

// Export for use in other files
window.CampusAPI = CampusAPI;