import { parse } from "@babel/parser";
import traverse from "@babel/traverse";
import { Injectable } from "@nestjs/common";
import * as fs from "fs";
import * as path from "path";

interface CodeClone {
  file1: string;
  file2: string;
  lines1: [number, number];
  lines2: [number, number];
  similarity: number;
  codeSnippet: string;
}

interface SecurityVulnerability {
  type:
    | "sql_injection"
    | "xss"
    | "command_injection"
    | "path_traversal"
    | "hardcoded_secret";
  severity: "critical" | "high" | "medium" | "low";
  filePath: string;
  lineNumber: number;
  code: string;
  description: string;
  recommendation: string;
}

interface PerformanceBottleneck {
  type:
    | "n_plus_one"
    | "large_loop"
    | "blocking_operation"
    | "memory_inefficient";
  severity: "critical" | "high" | "medium" | "low";
  filePath: string;
  lineNumber: number;
  code: string;
  description: string;
  impact: string;
  suggestion: string;
}

interface TestCoverage {
  totalFiles: number;
  testedFiles: number;
  coveragePercentage: number;
  uncoveredFiles: string[];
  testFiles: string[];
  coverageByFile: Map<string, number>;
}

@Injectable()
export class AdvancedCodeAnalyzerEngine {
  detectCodeClones(projectPath: string): CodeClone[] {
    const clones: CodeClone[] = [];
    const files = this.getAllSourceFiles(projectPath);
    const fileContents = new Map<string, string[]>();

    for (const file of files) {
      const content = fs.readFileSync(file, "utf8");
      fileContents.set(file, content.split("\n"));
    }

    for (let i = 0; i < files.length; i++) {
      for (let j = i + 1; j < files.length; j++) {
        const file1 = files[i];
        const file2 = files[j];
        const lines1 = fileContents.get(file1)!;
        const lines2 = fileContents.get(file2)!;

        for (let start1 = 0; start1 < lines1.length - 5; start1++) {
          for (let start2 = 0; start2 < lines2.length - 5; start2++) {
            const similarity = this.calculateSimilarity(
              lines1.slice(start1, start1 + 10),
              lines2.slice(start2, start2 + 10),
            );

            if (similarity > 0.8) {
              clones.push({
                file1,
                file2,
                lines1: [start1 + 1, start1 + 10],
                lines2: [start2 + 1, start2 + 10],
                similarity: Math.round(similarity * 100),
                codeSnippet: lines1
                  .slice(start1, start1 + 10)
                  .join("\n")
                  .substring(0, 200),
              });
              start2 += 10;
            }
          }
        }
      }
    }

    return clones;
  }

  analyzeCodeCoverage(projectPath: string): TestCoverage {
    const sourceFiles = this.getAllSourceFiles(projectPath);
    const testFiles = sourceFiles.filter(
      (f) =>
        f.includes(".test.") || f.includes(".spec.") || f.includes("__tests__"),
    );
    const productionFiles = sourceFiles.filter(
      (f) =>
        !f.includes(".test.") &&
        !f.includes(".spec.") &&
        !f.includes("__tests__"),
    );

    const coverageByFile = new Map<string, number>();
    const testedFiles: string[] = [];

    for (const testFile of testFiles) {
      const content = fs.readFileSync(testFile, "utf8");
      const importMatches = content.match(/from ['\"](.+)['\"]/g) || [];

      for (const importMatch of importMatches) {
        const importPath = importMatch.match(/from ['\"](\.\.?\/.+)['\"]/);
        if (importPath) {
          const resolvedPath = path.resolve(
            path.dirname(testFile),
            importPath[1],
          );
          const possibleExtensions = [".ts", ".tsx", ".js", ".jsx"];

          for (const ext of possibleExtensions) {
            const fullPath = resolvedPath + ext;
            if (fs.existsSync(fullPath) && productionFiles.includes(fullPath)) {
              if (!testedFiles.includes(fullPath)) testedFiles.push(fullPath);
              const testCount = (content.match(/it\(|test\(/g) || []).length;
              coverageByFile.set(fullPath, Math.min(testCount * 20, 100));
            }
          }
        }
      }
    }

    const uncoveredFiles = productionFiles.filter(
      (f) => !testedFiles.includes(f),
    );

    return {
      totalFiles: productionFiles.length,
      testedFiles: testedFiles.length,
      coveragePercentage:
        productionFiles.length > 0
          ? Math.round((testedFiles.length / productionFiles.length) * 100)
          : 0,
      uncoveredFiles: uncoveredFiles.map((f) => path.relative(projectPath, f)),
      testFiles: testFiles.map((f) => path.relative(projectPath, f)),
      coverageByFile,
    };
  }

  detectSecurityVulnerabilities(projectPath: string): SecurityVulnerability[] {
    const vulnerabilities: SecurityVulnerability[] = [];
    const files = this.getAllSourceFiles(projectPath);

    for (const file of files) {
      const content = fs.readFileSync(file, "utf8");
      const lines = content.split("\n");

      lines.forEach((line, index) => {
        const lineNumber = index + 1;
        if (this.hasSQLInjectionRisk(line)) {
          vulnerabilities.push({
            type: "sql_injection",
            severity: "critical",
            filePath: path.relative(projectPath, file),
            lineNumber,
            code: line.trim(),
            description: "Potential SQL concatenation",
            recommendation: "Use parameterized queries or ORM",
          });
        }
        if (this.hasXSSRisk(line)) {
          vulnerabilities.push({
            type: "xss",
            severity: "high",
            filePath: path.relative(projectPath, file),
            lineNumber,
            code: line.trim(),
            description: "Direct HTML insertion without sanitization",
            recommendation: "Use DOMPurify or escape JSX",
          });
        }
        if (this.hasCommandInjectionRisk(line)) {
          vulnerabilities.push({
            type: "command_injection",
            severity: "critical",
            filePath: path.relative(projectPath, file),
            lineNumber,
            code: line.trim(),
            description: "Shell execution with user input",
            recommendation: "Avoid exec/eval; whitelist inputs",
          });
        }
        if (this.hasPathTraversalRisk(line)) {
          vulnerabilities.push({
            type: "path_traversal",
            severity: "high",
            filePath: path.relative(projectPath, file),
            lineNumber,
            code: line.trim(),
            description: "Path usage from user input",
            recommendation: "Validate paths and use path.resolve()",
          });
        }
        if (this.hasHardcodedSecret(line)) {
          vulnerabilities.push({
            type: "hardcoded_secret",
            severity: "critical",
            filePath: path.relative(projectPath, file),
            lineNumber,
            code: "*** REDACTED ***",
            description: "Potential hardcoded secret",
            recommendation: "Use environment variables",
          });
        }
      });
    }

    return vulnerabilities;
  }

  detectPerformanceBottlenecks(projectPath: string): PerformanceBottleneck[] {
    const bottlenecks: PerformanceBottleneck[] = [];
    const files = this.getAllSourceFiles(projectPath);

    for (const file of files) {
      try {
        const content = fs.readFileSync(file, "utf8");
        const lines = content.split("\n");

        const ast = parse(content, {
          sourceType: "module",
          plugins: ["typescript", "jsx"],
          errorRecovery: true,
        });
        let currentLine = 0;

        traverse(ast as any, {
          CallExpression: (nodePath: any) => {
            const node = nodePath.node;
            if (this.isInsideLoop(nodePath)) {
              const code = content.substring(
                (node as any).start || 0,
                (node as any).end || 0,
              );
              if (this.isAsyncDatabaseCall(code)) {
                currentLine = this.getLineNumber(
                  content,
                  (node as any).start || 0,
                );
                bottlenecks.push({
                  type: "n_plus_one",
                  severity: "critical",
                  filePath: path.relative(projectPath, file),
                  lineNumber: currentLine,
                  code: lines[currentLine - 1]?.trim() || "",
                  description: "DB call inside loop",
                  impact: "Many queries",
                  suggestion: "Use joins or batch loading",
                });
              }
            }
          },
          ForStatement: (nodePath: any) => {
            const node = nodePath.node;
            const loopSize = this.estimateLoopSize(nodePath);
            if (loopSize > 1000) {
              currentLine = this.getLineNumber(
                content,
                (node as any).start || 0,
              );
              bottlenecks.push({
                type: "large_loop",
                severity: "high",
                filePath: path.relative(projectPath, file),
                lineNumber: currentLine,
                code: lines[currentLine - 1]?.trim() || "",
                description: `Large loop (${loopSize} iterations)`,
                impact: "May freeze UI or high CPU",
                suggestion: "Use pagination or web workers",
              });
            }
          },
          AwaitExpression: (nodePath: any) => {
            const node = nodePath.node;
            if (this.isInRenderMethod(nodePath)) {
              currentLine = this.getLineNumber(
                content,
                (node as any).start || 0,
              );
              bottlenecks.push({
                type: "blocking_operation",
                severity: "high",
                filePath: path.relative(projectPath, file),
                lineNumber: currentLine,
                code: lines[currentLine - 1]?.trim() || "",
                description: "Await in render method",
                impact: "Blocks render",
                suggestion: "Use useEffect or async data hooks",
              });
            }
          },
        });

        lines.forEach((line, index) => {
          if (/for|while/.test(line) && /push\(/.test(line)) {
            bottlenecks.push({
              type: "memory_inefficient",
              severity: "medium",
              filePath: path.relative(projectPath, file),
              lineNumber: index + 1,
              code: line.trim(),
              description: "Array push inside loop",
              impact: "High memory usage",
              suggestion: "Pre-allocate or use Array.from",
            });
          }
          if (line.includes("new RegExp") || line.includes("/.*.*.*.*./")) {
            bottlenecks.push({
              type: "blocking_operation",
              severity: "medium",
              filePath: path.relative(projectPath, file),
              lineNumber: index + 1,
              code: line.trim(),
              description: "Complex regex",
              impact: "Possible ReDoS",
              suggestion: "Simplify regex",
            });
          }
        });
      } catch (error) {
        console.error(`Error analyzing ${file}:`, error);
      }
    }

    return bottlenecks;
  }

  detectMemoryLeaks(projectPath: string): any[] {
    const leaks: any[] = [];
    const files = this.getAllSourceFiles(projectPath);

    for (const file of files) {
      const content = fs.readFileSync(file, "utf8");
      const lines = content.split("\n");

      lines.forEach((line, index) => {
        const lineNumber = index + 1;
        if (/addEventListener|on\(/.test(line)) {
          const hasCleanup = this.checkForCleanup(
            lines,
            index,
            "removeEventListener",
          );
          if (!hasCleanup) {
            leaks.push({
              type: "event_listener",
              severity: "medium",
              filePath: path.relative(projectPath, file),
              lineNumber,
              code: line.trim(),
              description: "Event listener without cleanup",
              suggestion: "Add removeEventListener in cleanup",
            });
          }
        }
        if (/setInterval/.test(line)) {
          const hasCleanup = this.checkForCleanup(
            lines,
            index,
            "clearInterval",
          );
          if (!hasCleanup) {
            leaks.push({
              type: "interval",
              severity: "high",
              filePath: path.relative(projectPath, file),
              lineNumber,
              code: line.trim(),
              description: "setInterval without clearInterval",
              suggestion: "Store interval ID and clear it",
            });
          }
        }
        if (/setTimeout/.test(line) && /\d{4,}/.test(line)) {
          const hasCleanup = this.checkForCleanup(lines, index, "clearTimeout");
          if (!hasCleanup) {
            leaks.push({
              type: "timeout",
              severity: "low",
              filePath: path.relative(projectPath, file),
              lineNumber,
              code: line.trim(),
              description: "Long timeout without clearTimeout",
              suggestion: "Store timeout ID and clear it",
            });
          }
        }
        if (/subscribe\(/.test(line)) {
          const hasCleanup = this.checkForCleanup(lines, index, "unsubscribe");
          if (!hasCleanup) {
            leaks.push({
              type: "subscription",
              severity: "high",
              filePath: path.relative(projectPath, file),
              lineNumber,
              code: line.trim(),
              description: "Subscription without unsubscribe",
              suggestion: "Unsubscribe in cleanup",
            });
          }
        }
        if (
          /window\.\w+\s*=|global\.\w+\s*=/.test(line) &&
          !line.includes("const") &&
          !line.includes("let")
        ) {
          leaks.push({
            type: "global_variable",
            severity: "medium",
            filePath: path.relative(projectPath, file),
            lineNumber,
            code: line.trim(),
            description: "Global variable assignment without cleanup",
            suggestion: "Avoid global variables",
          });
        }
      });
    }

    return leaks;
  }

  private getAllSourceFiles(projectPath: string): string[] {
    const files: string[] = [];
    const traverseDir = (currentPath: string) => {
      const entries = fs.readdirSync(currentPath, { withFileTypes: true });
      for (const entry of entries) {
        const fullPath = path.join(currentPath, entry.name);
        if (entry.isDirectory()) {
          if (
            !["node_modules", ".git", "dist", "build", "coverage"].includes(
              entry.name,
            )
          ) {
            traverseDir(fullPath);
          }
        } else if (entry.isFile()) {
          const ext = path.extname(entry.name);
          if ([".ts", ".tsx", ".js", ".jsx"].includes(ext))
            files.push(fullPath);
        }
      }
    };
    traverseDir(projectPath);
    return files;
  }

  private calculateSimilarity(lines1: string[], lines2: string[]): number {
    if (lines1.length !== lines2.length) return 0;
    let matches = 0;
    for (let i = 0; i < lines1.length; i++) {
      const normalized1 = lines1[i].trim().replace(/\s+/g, " ");
      const normalized2 = lines2[i].trim().replace(/\s+/g, " ");
      if (normalized1 === normalized2) {
        matches++;
      } else {
        const distance = this.levenshteinDistance(normalized1, normalized2);
        const maxLength = Math.max(normalized1.length, normalized2.length);
        if (maxLength > 0) matches += 1 - distance / maxLength;
      }
    }
    return matches / lines1.length;
  }

  private levenshteinDistance(str1: string, str2: string): number {
    const matrix: number[][] = [];
    for (let i = 0; i <= str2.length; i++) matrix[i] = [i];
    for (let j = 0; j <= str1.length; j++) matrix[0][j] = j;
    for (let i = 1; i <= str2.length; i++) {
      for (let j = 1; j <= str1.length; j++) {
        if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j] + 1,
          );
        }
      }
    }
    return matrix[str2.length][str1.length];
  }

  private hasSQLInjectionRisk(line: string): boolean {
    const patterns = [
      /query.*\+.*req\.|query.*\$\{.*req\./,
      /execute.*\+.*params|execute.*\$\{.*params/,
      /raw\(.*\+|raw\(.*\$\{/,
    ];
    return patterns.some((p) => p.test(line));
  }

  private hasXSSRisk(line: string): boolean {
    const patterns = [
      /innerHTML\s*=(?!.*DOMPurify)/,
      /dangerouslySetInnerHTML(?!.*DOMPurify)/,
      /\.html\((?!.*escape)/,
    ];
    return patterns.some((p) => p.test(line));
  }

  private hasCommandInjectionRisk(line: string): boolean {
    const patterns = [
      /exec\(.*req\.|spawn\(.*req\.|eval\(.*req\./,
      /system\(.*req\.|shell_exec\(.*req\./,
    ];
    return patterns.some((p) => p.test(line));
  }

  private hasPathTraversalRisk(line: string): boolean {
    const patterns = [
      /readFile\(.*req\.|writeFile\(.*req\./,
      /join\(.*req\..*\)|resolve\(.*req\..*\)/,
    ];
    return (
      patterns.some((p) => p.test(line)) &&
      !line.includes("path.resolve") &&
      !line.includes("normalize")
    );
  }

  private hasHardcodedSecret(line: string): boolean {
    const patterns = [
      /api[_-]?key\s*=\s*['"][a-zA-Z0-9]{20,}['"]/i,
      /password\s*=\s*['"][^'\"]{8,}['"]/i,
      /secret\s*=\s*['"][a-zA-Z0-9]{20,}['"]/i,
      /token\s*=\s*['"][a-zA-Z0-9]{20,}['"]/i,
      /aws[_-]?secret/i,
      /private[_-]?key\s*=\s*['"]-----BEGIN/i,
    ];
    if (
      line.includes("example") ||
      line.includes("test") ||
      line.includes("XXXXX")
    )
      return false;
    return patterns.some((p) => p.test(line));
  }

  private isInsideLoop(nodePath: any): boolean {
    let parent = nodePath.parent;
    while (parent) {
      if (
        [
          "ForStatement",
          "WhileStatement",
          "DoWhileStatement",
          "ForInStatement",
          "ForOfStatement",
        ].includes(parent.type)
      )
        return true;
      parent = parent.parent;
    }
    return false;
  }

  private isAsyncDatabaseCall(code: string): boolean {
    const dbPatterns = [
      /await.*\.find\(/,
      /await.*\.findOne\(/,
      /await.*\.query\(/,
      /await.*\.execute\(/,
      /await.*\.select\(/,
    ];
    return dbPatterns.some((p) => p.test(code));
  }

  private estimateLoopSize(nodePath: any): number {
    const node = nodePath.node;
    if (node.test && node.test.type === "BinaryExpression") {
      const right = node.test.right;
      if (right && right.type === "NumericLiteral") return right.value;
      if (
        right &&
        right.type === "MemberExpression" &&
        right.property &&
        right.property.name === "length"
      )
        return 1000;
    }
    return 100;
  }

  private isInRenderMethod(nodePath: any): boolean {
    let parent = nodePath.parent;
    while (parent) {
      if (
        parent.type === "ClassMethod" &&
        parent.key &&
        parent.key.name === "render"
      )
        return true;
      if (
        parent.type === "FunctionDeclaration" &&
        parent.id &&
        /^[A-Z]/.test(parent.id.name)
      )
        return true;
      parent = parent.parent;
    }
    return false;
  }

  private getLineNumber(content: string, position: number): number {
    return content.substring(0, position).split("\n").length;
  }

  private checkForCleanup(
    lines: string[],
    startIndex: number,
    cleanupMethod: string,
  ): boolean {
    const searchRange = lines.slice(startIndex, startIndex + 50).join("\n");
    return searchRange.includes(cleanupMethod);
  }
}
