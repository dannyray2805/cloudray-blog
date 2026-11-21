---
title: "Steps for LoginVSI Target setup i.e. the VMware View/XenDesktop/XenApp environment"
pubDate: 2012-12-08
description: "Install the LoginVSI ‘Target setup’ software. When prompted, provide the ‘VSI Share’ path NOTE: Please ignore any warnings or information related popups, once done follow below steps to modify the scripts. Navigate to the software path – C:\\Program Files\\Login Consultants\\VSI\\Fil"
category: "Benchmarking"
tags: ["LoginVSI","Enterprise Virtualization"]
draft: false
---

<p>Install the LoginVSI ‘Target setup’ software. When prompted, provide the ‘VSI Share’ path</p>
<p><strong>NOTE</strong>: Please ignore any warnings or information related popups, once done follow below steps to modify the scripts.</p>
<p>Navigate to the software path &#8211; C:\Program Files\Login Consultants\VSI\Files\Logon.cmd</p>
<p>–Remove the following line from the batch file:</p>
<pre>REG ADD HKCU\Software\Microsoft\Windows\CurrentVersion\Run /v Locallogon /t REG_SZ /d "%programfiles%\Login Consultants\VSI\Files\LocalLogon.cmd" /f</pre>
<div>–Add the following line at the bottom of the batch file:</div>
<pre>call LocalLogon.cmd</pre>
<div>Save the changes</div>
<div>Navigate to the file path &#8211; C:\Program Files\Login Consultants\VSI\Files\LocalLogon.cmd</div>
<div>–Remove the 2 lines that contains the word &#8216;kidkey&#8217;</div>
<div>Create a shortcut of the &#8216;Logon.cmd &#8211; shortcut&#8217; file in startup programs folder.</div>
<div>–Right-click the Logon.cmd file and select a &#8216;Create shortcut&#8217; to create a shortcut of the script.</div>
<div>–Start &gt; All Programs &gt; scroll down to &#8216;Startup&#8217; folder</div>
<div>–Right-click &#8216;startup&#8217; folder &gt; Select Open &gt; Drag n drop the &#8216;Logon.cmd &#8211; shortcut&#8217; file create in above step to the startup folder directory.</div>
<div>Apart from this, please also install any application(s) that you think should be added in the custom script depending on the type of image (GPU, standard etc.)</div>
