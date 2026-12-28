#!/usr/bin/env python3
# Example for test-gates: check-sudo must fail (sudo in quotes).
import subprocess
subprocess.run(["sudo", "true"], check=True)
