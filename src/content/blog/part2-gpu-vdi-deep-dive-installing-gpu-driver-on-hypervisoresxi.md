---
title: "Part2: GPU VDI deep dive – Installing GPU driver on hypervisor(ESXi)"
pubDate: 2013-07-05
description: "Installing async drivers on ESXi 5.x (2005205) Async drivers are developed by third-party vendors and are subjected to the VMware certification process. They are released in a ESXi software package called a vSphere Installation Bundle (VIB). Recommended Method: Existing ESXi inst"
category: "Enterprise Virtualization"
tags: ["ESXi","GPU","horizon view","NVIDIA","vSphere 5","Horizon","VMware View","vSphere"]
draft: false
---

<address><strong>Installing async drivers on ESXi 5.x</strong> (<a href="http://kb.vmware.com/selfservice/microsites/search.do?language=en_US&amp;cmd=displayKC&amp;externalId=2005205">2005205</a>)</address>
<address>Async drivers are developed by third-party vendors and are subjected to the VMware certification process. They are released in a ESXi software package called a vSphere Installation Bundle (VIB).</address>
<address><b>Recommended Method: </b><span style="text-decoration:underline;">Existing ESXi installation using esxcli and async driver VIB file</span></address>
<address>You can install async drivers on an existing ESXi host from an async driver VIB file. The VIB file is copied to the ESXi host using the datastore browser, and installed using esxcli in the ESXi shell.</address>
<address><strong>Note</strong>: This requires remote ESXi network connectivity using the vSphere Client.</address>
<address>To install the async drivers:</address>
<address><b>Steps 1 to 3 are not required if you’re uploading the .VIB file onto the datastore (local/shared) of the ESXi host.</b></address>
<address>
<ol>
<li>Extract the contents of the async driver zip file.</li>
<li>Identify the offline-bundle.zip file(s).</li>
<li>Extract the contents of the offline-bundle.zip file(s).</li>
<li>Identify the async-driver.vib file(s).</li>
<li>Log into the ESXi host using the vSphere Client with administrator privileges, such as root.</li>
<li>Using the Datastore Browser, upload the async-driver.vib file(s) to an ESXi host’s datastore.</li>
<li>Enter the host into maintenance mode.</li>
</ol>
</address>
<address><b>Else, you get the following error:</b></address>
<address>~ # esxcli software vib install -v /vmfs/volumes/LocalStorage14/NVIDIA-VMware-304.76-1OEM.510.0.0.802205.x86_64.vib</address>
<address>[MaintenanceModeError]</address>
<address>MaintenanceMode is required to remove: []; install: [NVIDIA_bootbank_NVIDIA-VMware_ESXi_5.1_Host_Driver_304.76-1OEM.51</address>
<address>0.0.0.802205].</address>
<address>Please refer to the log file for more details.</address>
<address>
<ol>
<li>Log in as root to the ESXi console through SSH or iLO/DRAC.</li>
<li><em>9.     </em>Run this command to install drivers from the VIB file (this requires an absolute path):esxcli software vib install –v /path/<em>async-driver.vib</em>For example:esxcli software vib install –v /vmfs/volumes/datastore/<em>async-driver.vib</em><em></em></li>
</ol>
</address>
<address><em><b>You get the following lines if driver installation is successful:</b></em><em><b></b></em></address>
<address>~ # esxcli software vib install -v /vmfs/volumes/LocalStorage14/NVIDIA-VMware-304.76-1OEM.510.0.0.802205.x86_64.vib</address>
<address>Installation Result</address>
<address>Message: Operation finished successfully.</address>
<address>Reboot Required: false</address>
<address>VIBs Installed: NVIDIA_bootbank_NVIDIA-VMware_ESXi_5.1_Host_Driver_304.76-1OEM.510.0.0.802205</address>
<address>VIBs Removed:</address>
<address>VIBs Skipped:</address>
<address>~ #</address>
<address>
<ol>
<li>Reboot the ESXi host.</li>
<li>Exit maintenance mode.</li>
</ol>
</address>
<address><strong>Note:</strong> An ESX host can be updated remotely using the esxcli utility, which is part of the vSphere CLI. For more information on using esxcli, see the <a href="https://www.vmware.com/support/developer/vcli/" target="_blank">vSphere Command-Line Interface Documentation</a> page.</address>
