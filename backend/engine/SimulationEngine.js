const PlantState = require('../models/PlantState');
const RuleProcessor = require('./RuleProcessor');

/**
 * SimulationEngine — Runs time-step simulations of plant growth.
 * Each day: evaluate rules → apply effects → apply bonuses → clamp values → record state.
 */
class SimulationEngine {
  constructor(rulesPath) {
    this.ruleProcessor = new RuleProcessor(rulesPath);
    this.currentState = new PlantState();
    this.history = [this.currentState.toJSON()];
  }

  /**
   * Reset simulation to initial state.
   */
  reset() {
    this.currentState = new PlantState();
    this.history = [this.currentState.toJSON()];
    return this.currentState.toJSON();
  }

  /**
   * Run a single time step (one day).
   */
  step(inputs) {
    if (!this.currentState.alive) {
      return { state: this.currentState.toJSON(), message: 'Plant is dead. Reset to start over.' };
    }

    const newState = this.currentState.clone();
    newState.day += 1;
    newState.events = [];

    // 1. Evaluate rules
    const { effects, appliedRules } = this.ruleProcessor.evaluate(inputs);
    
    // Record which rules fired
    newState.events = appliedRules.map((r) => r.name);

    // 2. Track consecutive optimal days for bonus
    if (this.ruleProcessor.isOptimal(effects)) {
      newState.consecutiveOptimalDays += 1;
    } else {
      newState.consecutiveOptimalDays = 0;
    }

    // 3. Apply growth multiplier for consecutive optimal days
    let growthDelta = effects.growth;
    const bonuses = this.ruleProcessor.getBonuses();
    if (
      bonuses.consecutiveOptimalDays &&
      newState.consecutiveOptimalDays >= bonuses.consecutiveOptimalDays.threshold
    ) {
      growthDelta *= bonuses.consecutiveOptimalDays.growthMultiplier;
      newState.events.push('🚀 Growth Acceleration Bonus!');
    }

    // 4. Recovery bonus: if stress is high and drops, health recovers faster
    if (
      bonuses.recoveryBonus &&
      newState.stress >= bonuses.recoveryBonus.stressThreshold &&
      effects.stress < 0
    ) {
      effects.health += bonuses.recoveryBonus.healthRecoveryOnLowStress;
      newState.events.push('💚 Recovery Bonus Active');
    }

    // 5. Apply effects
    newState.growth = this.clamp(newState.growth + growthDelta, 0, 100);
    newState.health = this.clamp(newState.health + effects.health, 0, 100);
    newState.stress = this.clamp(newState.stress + effects.stress, 0, 100);

    // 6. Natural stress decay (small amount each day)
    if (newState.stress > 0) {
      newState.stress = this.clamp(newState.stress - 1, 0, 100);
    }

    // 7. Determine status labels
    const growthStatus = this.ruleProcessor.getGrowthStatus(newState.growth);
    newState.status = `${growthStatus.emoji} ${growthStatus.label}`;
    
    const healthStatus = this.ruleProcessor.getHealthLabel(newState.health);
    newState.healthLabel = healthStatus.label;

    // 8. Check if plant dies
    if (newState.health <= 0) {
      newState.alive = false;
      newState.status = '💀 Dead';
      newState.healthLabel = 'Dead';
      newState.events.push('☠️ The plant has died.');
    }

    // 9. High stress event
    if (newState.stress >= 80 && newState.alive) {
      newState.events.push('⚠️ Critical stress level!');
    }

    this.currentState = newState;
    this.history.push(newState.toJSON());

    return { state: newState.toJSON() };
  }

  /**
   * Run simulation for N days with the given inputs.
   */
  runSimulation(inputs, days = 10) {
    this.reset();
    const results = [];

    for (let i = 0; i < days; i++) {
      const { state } = this.step(inputs);
      results.push(state);
      if (!state.alive) break;
    }

    return {
      history: this.history,
      finalState: this.currentState.toJSON(),
      totalDays: this.currentState.day,
    };
  }

  /**
   * Get current state.
   */
  getState() {
    return {
      state: this.currentState.toJSON(),
      history: this.history,
    };
  }

  /**
   * Get available variables and rules for frontend.
   */
  getConfig() {
    return {
      variables: this.ruleProcessor.getVariables(),
      rules: this.ruleProcessor.getRules(),
      bonuses: this.ruleProcessor.getBonuses(),
      statusThresholds: this.ruleProcessor.config.statusThresholds,
      healthStatuses: this.ruleProcessor.config.healthStatuses,
    };
  }

  /**
   * Clamp a value between min and max.
   */
  clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }
}

module.exports = SimulationEngine;
