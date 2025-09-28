<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
                xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math"
                xmlns:mml="http://www.w3.org/1998/Math/MathML"
                exclude-result-prefixes="m"
                version="1.0">

  <xsl:output method="xml" indent="yes"/>

  <!-- Chuyển root OMML thành MathML -->
  <xsl:template match="/m:oMath | /m:oMathPara">
    <mml:math display="block">
      <xsl:apply-templates select="node()"/>
    </mml:math>
  </xsl:template>

  <!-- Chuyển các thành phần toán cơ bản -->
  <xsl:template match="m:t">
    <mml:mi>
      <xsl:value-of select="normalize-space(.)"/>
    </mml:mi>
  </xsl:template>

  <xsl:template match="m:num">
    <xsl:apply-templates select="node()"/>
  </xsl:template>
  <xsl:template match="m:den">
    <xsl:apply-templates select="node()"/>
  </xsl:template>

  <xsl:template match="m:f">
    <mml:mfrac>
      <xsl:apply-templates select="m:num/*"/>
      <xsl:apply-templates select="m:den/*"/>
    </mml:mfrac>
  </xsl:template>

  <xsl:template match="m:sSup">
    <mml:msup>
      <xsl:apply-templates select="m:e/*"/>
      <xsl:apply-templates select="m:sup/*"/>
    </mml:msup>
  </xsl:template>

  <xsl:template match="m:sSub">
    <mml:msub>
      <xsl:apply-templates select="m:e/*"/>
      <xsl:apply-templates select="m:sub/*"/>
    </mml:msub>
  </xsl:template>

  <xsl:template match="m:sSubSup">
    <mml:msubsup>
      <xsl:apply-templates select="m:e/*"/>
      <xsl:apply-templates select="m:sub/*"/>
      <xsl:apply-templates select="m:sup/*"/>
    </mml:msubsup>
  </xsl:template>

  <xsl:template match="m:rad">
    <mml:msqrt>
      <xsl:apply-templates select="m:e/*"/>
    </mml:msqrt>
  </xsl:template>

  <xsl:template match="m:degree">
    <mml:mroot>
      <xsl:apply-templates select="m:e/*"/>
      <xsl:apply-templates select="m:deg/*"/>
    </mml:mroot>
  </xsl:template>

  <xsl:template match="m:d">
    <mml:mo>(</mml:mo>
    <xsl:apply-templates select="node()"/>
    <mml:mo>)</mml:mo>
  </xsl:template>

  <!-- Các phần tử khác sẽ được áp dụng đệ quy nội dung bên trong -->
  <xsl:template match="*">
    <xsl:apply-templates/>
  </xsl:template>

</xsl:stylesheet>
