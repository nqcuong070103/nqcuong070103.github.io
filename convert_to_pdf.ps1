$folderPath = "d:\Git\Portfolio"
$word = New-Object -ComObject Word.Application
$word.Visible = $false

$files = Get-ChildItem -Path $folderPath -Filter "*.docx"
foreach ($file in $files) {
    Write-Host "Converting $($file.Name)..."
    $doc = $word.Documents.Open($file.FullName)
    $pdfPath = [System.IO.Path]::ChangeExtension($file.FullName, ".pdf")
    
    # 17 is the wdFormatPDF enum value
    $doc.SaveAs([ref] $pdfPath, [ref] 17)
    $doc.Close()
    Write-Host "Saved $($pdfPath)"
}

$word.Quit()
[System.Runtime.Interopservices.Marshal]::ReleaseComObject($word) | Out-Null
Write-Host "Done!"
