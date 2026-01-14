import { create, all } from 'mathjs';
import { AngleUnit } from '../types';

// Initialize mathjs
const math = create(all, {});

export const evaluateExpression = (expression: string, angleUnit: AngleUnit): string => {
  try {
    // 1. Sanitize visual symbols to mathematical operators
    let cleanExpr = expression
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/π/g, 'pi')
      .replace(/√\(/g, 'sqrt(') // Handle function style
      .replace(/√(\d+)/g, 'sqrt($1)'); // Handle number style

    // 2. Handle Percentages specific logic
    // Case 1: X + Y% -> X + (X * Y / 100)
    // Case 2: X - Y% -> X - (X * Y / 100)
    // Case 3: X * Y% -> X * (Y / 100)
    // Case 4: X / Y% -> X / (Y / 100)
    
    // We use a regex loop to resolve percentages from left to right for strict order
    // Regex matches: (number)(operator)(number)%
    const percentOpRegex = /(\d+(?:\.\d+)?)\s*([\+\-])\s*(\d+(?:\.\d+)?)%/;
    
    // While there is an additive percent pattern
    let match = cleanExpr.match(percentOpRegex);
    while (match) {
        const [full, left, op, right] = match;
        const replacement = `${left}${op}(${left}*${right}/100)`;
        cleanExpr = cleanExpr.replace(full, replacement);
        match = cleanExpr.match(percentOpRegex);
    }

    // Handle multiplicative/standalone percents: 50% -> 0.5
    cleanExpr = cleanExpr.replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');

    // 3. Handle Angle Units for Trig
    // Mathjs uses radians by default. If we are in DEG mode, we need to convert.
    // We can inject custom functions or transform the input strings
    if (angleUnit === AngleUnit.DEG) {
       cleanExpr = cleanExpr.replace(/sin\(/g, 'sin(deg ')
       cleanExpr = cleanExpr.replace(/cos\(/g, 'cos(deg ')
       cleanExpr = cleanExpr.replace(/tan\(/g, 'tan(deg ')
    }

    // 4. Evaluate
    const result = math.evaluate(cleanExpr);

    // 5. Check for infinity/NaN
    if (!isFinite(result) || isNaN(result)) {
        if (result === Infinity || result === -Infinity) return "Error: DivByZero";
        return "Error: Invalid";
    }

    // 6. Format
    return math.format(result, { precision: 10, lowerExp: -9, upperExp: 9, notation: 'auto' }).toString();

  } catch (error: any) {
    if (error.message && error.message.includes("Undefined symbol")) {
        return "Error: Invalid";
    }
    return "Error";
  }
};

// Unit Tests (Embedded for verification requirement)
export const runUnitTests = () => {
    const tests = [
        { expr: "2+2", expect: "4" },
        { expr: "10/2", expect: "5" },
        { expr: "2+5*3", expect: "17" }, // Priorities
        { expr: "(2+5)*3", expect: "21" }, // Parentheses
        { expr: "200+10%", expect: "220" }, // Add percentage
        { expr: "200*50%", expect: "100" }, // Mult percentage
        { expr: "sin(30)", mode: AngleUnit.DEG, expect: "0.5" }, // Trig Deg
        { expr: "sin(pi/2)", mode: AngleUnit.RAD, expect: "1" }, // Trig Rad
        { expr: "5/0", expect: "Error: DivByZero" }, // Error
        { expr: "sqrt(16)", expect: "4" },
    ];
    
    let passed = 0;
    tests.forEach(t => {
        const res = evaluateExpression(t.expr, t.mode || AngleUnit.DEG);
        // Loose equality for floating point string comparisons if needed, but mathjs format handles most
        if (res === t.expect || Math.abs(parseFloat(res) - parseFloat(t.expect)) < 0.0000001) passed++;
        else console.warn(`Test failed: ${t.expr}. Got ${res}, expected ${t.expect}`);
    });
    console.log(`Unit Tests: ${passed}/${tests.length} passed.`);
};