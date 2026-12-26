# User guide
1. **Test generator:** describe a temperature, torque or speed rule, such as "Stop when torque exceeds 60 Nm".
2. **Test execution:** select cases and run. FAIL means the simulator disagreed with the expected result.
   Decide whether the expectation or the system is wrong.
3. **Sensor analysis:** analyze the held-out rows and read precision, recall and F1.
4. **Log analyzer:** try `data/sample.log`. Do not upload confidential logs.
5. **Dashboard:** latest result per test, run history, sensor graph and optional AI summary.
6. **Reports:** download the summary as JSON.
