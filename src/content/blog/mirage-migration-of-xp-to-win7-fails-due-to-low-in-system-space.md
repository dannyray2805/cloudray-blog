---
title: "Mirage migration of XP to Win7 – fails due to low in system space?"
pubDate: 2013-11-06
description: "ScenarioThis is one of many scenarios that you may come across in your WinXP to Win7 migration project/POC. You turn on migration using VMware Mirage and the migration fails in the middle due to source machine WinXP is low in free system disk space. What do you? Extend C drive (i"
category: "Enterprise Virtualization"
tags: ["vmware mirage"]
draft: false
---

<address><strong>Scenario</strong><br />This is one of many scenarios that you may come across in your WinXP to Win7 migration project/POC. You turn on migration using VMware Mirage and the migration fails in the middle due to source machine WinXP is low in free system disk space. What do you? Extend C drive (if disk type is simple and not dynamic) using one of the free tools available in the market.<br /><a title="EASEUS Partition Master Free edition" href="http://www.partition-tool.com/personal.htm" target="_blank">EASEUS Partition Master (Home Edition)</a> <br /><a title="Paragon Partition Manager Express" href="http://www.paragon-software.com/home/pm-express/" target="_blank">Paragon Partition Manager Express</a></address>
<address>
<address><strong>Workaround/Resolution</strong></address>
<address><strong></strong>Personally I&#8217;ve used partition manager tool from EASEUS. It is simple. Follow the below steps to extend C/system drive in your WinXP:</address>
<address>1) Back up your windows XP machine using the tool or using windows native NETBACKUP utility.<br />2) Add a new disk to your windows XP machine and/or shrink alternate data drive and extend C/system drive following the steps mentioned here &#8211; <a href="http://www.partition-tool.com/easeus-partition-manager/help/resizing-and-moving-partition.htm" rel="nofollow">http://www.partition-tool.com/easeus-partition-manager/help/resizing-and-moving-partition.htm</a><br />3) Download/install EASEUS partition manager tool in your windows XP machine.<br />4) Open the tool, highlight C/system drive<br />5) Drag the tool bar till the end to cover the entire unallocated disk space (from the newly added disk drive)<br />6) Click OK and Apply changes. <br /><strong>NOTE</strong>: Ensure &#8216;Shutdown the computer after changes applied&#8217; is checked.<br />7) Power on the XP machine and you can see the C/system drive extended!</address>
<p>P.S. : For dynamic disk, you need to purchase the EASEUS parition manager Professional version.</p>
</address>
