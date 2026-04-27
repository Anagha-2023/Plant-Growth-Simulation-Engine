const fs = require('fs');
const path = require('path');

/**
 * RuleProcessor — Loads rules from JSON and evaluates them against inputs.
 * Fully data-driven: adding rules or variables requires only editing rules.json.
 */
class RuleProcessor {
  constructor(rulesPath) {
    const raw = fs.readFileSync(rulesPath || path.join(__dirname, '..', 'config', 'rules.json'), 'utf-8');
    this.config = JSON.parse(raw);
    this.rules = this.config.rules || [];
    this.variables = this.config.variables || [];
    this.statusThresholds = this.config.statusThresholds || [];
    this.healthStatuses = this.config.healthStatuses || [];
    this.bonuses = this.config.bonuses || {};
  }

  /**
   * Reload rules from disk (hot-reload support)
   */
  reload(rulesPath) {
    const raw = fs.readFileSync(rulesPath || path.join(__dirname, '..', 'config', 'rules.json'), 'utf-8');
    this.config = JSON.parse(raw);
    this.rules = this.config.rules || [];
    this.variables = this.config.variables || [];
    this.statusThresholds = this.config.statusThresholds || [];
    this.healthStatuses = this.config.healthStatuses || [];
    this.bonuses = this.config.bonuses || {};
  }

  /**
   * Find all rules whose conditions match the provided inputs.
   * A rule matches if ALL of its conditions are satisfied by the inputs.
   * Supports partial matching — a rule with {water: "low"} matches any sunlight/humidity.
   */
  findMatchingRules(inputs) {
    return this.rules.filter((rule) => {
      return Object.entries(rule.conditions).every(([key, value]) => {
        return inputs[key] === value;
      });
    });
  }

  /**
   * Evaluate matching rules and aggregate their effects.
   * Probability-based rules are rolled each time.
   */
  evaluate(inputs) {
    const matchingRules = this.findMatchingRules(inputs);
    const appliedRules = [];
    const totalEffects = { health: 0, stress: 0, growth: 0 };

    for (const rule of matchingRules) {
      const prob = rule.probability ?? 1.0;
      if (Math.random() <= prob) {
        appliedRules.push({
          id: rule.id,
          name: rule.name,
          description: rule.description,
        });
        totalEffects.health += rule.effects.health || 0;
        totalEffects.stress += rule.effects.stress || 0;
        totalEffects.growth += rule.effects.growth || 0;
      }
    }

    return { effects: totalEffects, appliedRules };
  }

  /**
   * Determine plant growth status based on growth value.
   */
  getGrowthStatus(growth) {
    let status = this.statusThresholds[0] || { label: 'Seedling', emoji: '🌱' };
    for (const tier of this.statusThresholds) {
      if (growth >= tier.minGrowth) {
        status = tier;
      }
    }
    return status;
  }

  /**
   * Determine health label based on health value.
   */
  getHealthLabel(health) {
    let label = this.healthStatuses[0] || { label: 'Dead', color: '#4a4a4a' };
    for (const tier of this.healthStatuses) {
      if (health >= tier.minHealth) {
        label = tier;
      }
    }
    return label;
  }

  /**
   * Check if a given day's effects constitute "optimal" conditions (positive growth & health).
   */
  isOptimal(effects) {
    return effects.growth > 0 && effects.health > 0 && effects.stress <= 0;
  }

  /**
   * Get the available input variables (for the frontend to render controls).
   */
  getVariables() {
    return this.variables;
  }

  /**
   * Get all rules (for transparency / the frontend to display).
   */
  getRules() {
    return this.rules;
  }

  /**
   * Get bonuses config.
   */
  getBonuses() {
    return this.bonuses;
  }
}

module.exports = RuleProcessor;
