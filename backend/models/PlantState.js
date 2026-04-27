/**
 * PlantState - Default state model for a simulated plant
 */
class PlantState {
  constructor(overrides = {}) {
    this.growth = overrides.growth ?? 10;
    this.health = overrides.health ?? 70;
    this.stress = overrides.stress ?? 0;
    this.day = overrides.day ?? 0;
    this.status = overrides.status ?? 'Seedling';
    this.healthLabel = overrides.healthLabel ?? 'Healthy';
    this.events = overrides.events ?? [];
    this.consecutiveOptimalDays = overrides.consecutiveOptimalDays ?? 0;
    this.alive = overrides.alive ?? true;
  }

  clone() {
    return new PlantState({
      growth: this.growth,
      health: this.health,
      stress: this.stress,
      day: this.day,
      status: this.status,
      healthLabel: this.healthLabel,
      events: [...this.events],
      consecutiveOptimalDays: this.consecutiveOptimalDays,
      alive: this.alive,
    });
  }

  toJSON() {
    return {
      day: this.day,
      growth: Math.round(this.growth * 100) / 100,
      health: Math.round(this.health * 100) / 100,
      stress: Math.round(this.stress * 100) / 100,
      status: this.status,
      healthLabel: this.healthLabel,
      events: this.events,
      consecutiveOptimalDays: this.consecutiveOptimalDays,
      alive: this.alive,
    };
  }
}

module.exports = PlantState;
