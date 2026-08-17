# Filename: warn.ps1
# Version: 0.1.0
# Plays a descending "wa wa waaa" scale to warn of a broken build or failing E2E
# Reserved for future use

[console]::beep(600, 300)
Start-Sleep -Milliseconds 80
[console]::beep(500, 300)
Start-Sleep -Milliseconds 80
[console]::beep(400, 300)
Start-Sleep -Milliseconds 80
[console]::beep(300, 600)
