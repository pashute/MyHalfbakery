# Filename: callme.ps1
# Version: 0.1.0
# Beeps 3 times in a stepped ascending pattern to alert developer that input is needed

[console]::beep(600, 200)
Start-Sleep -Milliseconds 100
[console]::beep(800, 200)
Start-Sleep -Milliseconds 100
[console]::beep(1000, 400)
