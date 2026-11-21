---
title: "Tackling first-run, first-time user prompts by Office customization tool (OCT) and Office ADAM templates"
pubDate: 2013-03-12
description: "This topic popped up in my mind while working with LoginVSI (the benchmarking tool for VDI) wherein the script that simulates a task worker environment in virtual desktops (horizon view, xendesktop etc.) stuck at the first run prompts (recommended settings, EULA, feedback/survey "
category: "Benchmarking"
tags: ["LoginVSI","VMware View","XenDesktop"]
draft: false
---

<address>This topic popped up in my mind while working with LoginVSI (the benchmarking tool for VDI) wherein the script that simulates a task worker environment in virtual desktops (horizon view, xendesktop etc.) stuck at the first run prompts (recommended settings, EULA, feedback/survey etc.) while opening office applications (word, outlook, excel) or adobe reader. So to avoid or prevent this from  happening, either we use OCT or office (2007/2010/2013) ADAM templates leveraging GPO. So below are the links that can get you resolve these issues in any environment where you want to disable these pop ups.</address>
<address> </address>
<address><a href="http://blogs.technet.com/b/odsupport/archive/2012/11/13/how-to-manage-the-opt_2d00_in-or-first-things-first-prompt-when-microsoft-office-2013-applications-are-first-launched.aspx">How to manage the Opt-in or First things first prompt when Microsoft Office 2013 applications are first launched</a> (this article clearly mentions the 2 ways to disable first run prompts in office applications &#8211; Using OCT or by using ADAM templates)</address>
<address> </address>
<address><a href="http://www.microsoft.com/en-us/download/details.aspx?id=18968">Office 2010 Administrative Template files (ADM, ADMX/ADML) and Office Customization Tool download</a> (this is the download link to ADAM templates and OCT.</address>
<address> </address>
<address>How to use ADAM templates:</address>
<address>Login using administrative credentials to your Active Directory server or any server where GPMT (group policy editor) is installed. </address>
<address>Pre-requisite: you should have admin privileges to the GPO where you want to import the templates)</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/03/adam.png"><img loading="lazy" data-attachment-id="456" data-permalink="/cloudray-blog/assets/wordpress/2013/03/adam.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/03/adam.png" data-orig-size="1073,205" data-comments-opened="1" data-image-title="GPO editor" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/03/adam.png" class="alignleft size-medium wp-image-456" alt="GPO editor" src="/cloudray-blog/assets/wordpress/2013/03/adam.png" width="300" height="57" srcset="/cloudray-blog/assets/wordpress/2013/03/adam.png 300w, /cloudray-blog/assets/wordpress/2013/03/adam.png 600w, /cloudray-blog/assets/wordpress/2013/03/adam.png 150w" sizes="auto, (max-width: 300px) 100vw, 300px" /></a> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address>Once imported, navigate to the following location to enable the &#8216;Disable Opt-in Wizard on first run&#8217;</address>
<address>Policies &gt; Classic ADM &gt; Microsoft Office 2010 &gt; Privacy &gt; Trust Center</address>
<address>Hope this helps&#8230;Thanks.</address>
