#pragma header
#define RUNTIME_POST_EFFECT_SHADER

uniform sampler2D sourceSwag;
uniform sampler2D backgroundSwag;
uniform int blendMode;

// The functions below are needed for the following blend modes:
// - HUE
// - SATURATION
// - COLOR
// - LUMINOSITY
// They're here at the top to prevent some cluttering!
// - Abnormal

float minVec3(vec3 color)
{
  return min(min(color.r, color.g), color.b);
}

float maxVec3(vec3 color)
{
  return max(max(color.r, color.g), color.b);
}

float lum(vec3 color)
{
  return dot(color, vec3(0.30, 0.59, 0.11));
}

float sat(vec3 color)
{
  return maxVec3(color) - minVec3(color);
}

vec3 clipColor(vec3 color)
{
  float luminance = lum(color);
  float minColor = minVec3(color);
  float maxColor = maxVec3(color);

  if (minColor < 0.0)
  {
    color = luminance + ((color - luminance) * luminance) / (luminance - minColor);
  }

  if (maxColor > 1.0)
  {
    color = luminance + ((color - luminance) * (1.0 - luminance)) / (maxColor - luminance);
  }

  return color;
}

vec3 setLum(vec3 colorBase, vec3 colorLum)
{
  vec3 delta = colorLum - lum(colorBase);
  vec3 c = colorBase;
  c.r = c.r + delta.r;
  c.g = c.g + delta.g;
  c.b = c.b + delta.b;
  return clipColor(c);
}

vec3 setSat(vec3 c, float s)
{
  float colorMin = minVec3(c);
  float colorMax = maxVec3(c);

  if (colorMax > colorMin)
  {
    if (c.r > colorMin && c.r < colorMax)
    {
      c.r = (((c.r - colorMin) * s) / (colorMax - colorMin));
    }
    else if (c.g > colorMin && c.g < colorMax)
    {
      c.g = (((c.g - colorMin) * s) / (colorMax - colorMin));
    }
    else if (c.b > colorMin && c.b < colorMax)
    {
      c.b = (((c.b - colorMin) * s) / (colorMax - colorMin));
    }

    if (c.r == colorMax)
      c.r = s;
    else if (c.r == colorMin)
      c.r = 0.0;

    if (c.g == colorMax)
      c.g = s;
    else if (c.g == colorMin)
      c.g = 0.0;

    if (c.b == colorMax)
      c.b = s;
    else if (c.b == colorMin)
      c.b = 0.0;
  }
  else
  {
      c = vec3(0.0, 0.0, 0.0);
  }

  return c;
}

const int DARKEN = 2;
const int DIFFERENCE = 3;
const int HARDLIGHT = 5;
const int INVERT = 6;
const int LIGHTEN = 8;
const int OVERLAY = 11;
const int COLORDODGE = 15;
const int COLORBURN = 16;
const int SOFTLIGHT = 17;
const int EXCLUSION = 18;
const int HUE = 19;
const int SATURATION = 20;
const int COLOR = 21;
const int LUMINOSITY = 22;

vec3 screen(vec3 bg, vec3 src)
{
  return 1.0 - (1.0 - bg) * (1.0 - src);
}

vec3 hardlight(vec3 bg, vec3 src)
{
  vec3 c1 = bg * src * 2.0;
  vec3 c2 = screen(bg, 2.0 * src - 1.0);
  return mix(c2, c1, vec3(lessThanEqual(src, vec3(0.5, 0.5, 0.5))));
}

vec3 difference(vec3 bg, vec3 src)
{
  return abs(bg - src);
}

vec3 invert(vec3 bg)
{
  return vec3(1.0, 1.0, 1.0) - bg;
}

vec3 colordodge(vec3 bg, vec3 src)
{
  if (all(equal(bg, vec3(0.0, 0.0, 0.0))))
  {
    return bg;
  }
  else if (all(equal(src, vec3(1.0, 1.0, 1.0))))
  {
    return src;
  }
  else
  {
    vec3 res = bg / (vec3(1.0, 1.0, 1.0) - src);
    return min(vec3(1.0, 1.0, 1.0), res);
  }
}

vec3 colorburn(vec3 bg, vec3 src)
{
  if (all(equal(bg, vec3(1.0, 1.0, 1.0))))
  {
    return bg;
  }
  else if (all(equal(src, vec3(0.0, 0.0, 0.0))))
  {
    return src;
  }
  else
  {
    return 1.0 - min(vec3(1.0, 1.0, 1.0), (vec3(1.0, 1.0, 1.0) - bg) / src);
  }
}

vec3 softlight(vec3 bg, vec3 src)
{
  vec3 blended = mix(((16.0 * bg - 12.0) * bg + 4.0) * bg, sqrt(bg), step(0.25, bg));
  vec3 result = mix(
    bg - (1.0 - 2.0 * src) * bg * (1.0 - bg),
    bg + (2.0 * src - 1.0) * (blended - bg),
    step(0.5, src)
  );

  return result;
}

vec3 exclusion(vec3 bg, vec3 src)
{
  return bg + src - vec3(2.0, 2.0, 2.0) * bg * src;
}

vec3 hue(vec3 bg, vec3 src)
{
  float lumBg = lum(bg);
  return setLum(setSat(src, sat(bg)), vec3(lumBg, lumBg, lumBg));
}

vec3 saturation(vec3 bg, vec3 src)
{
  float lumBg = lum(bg);
  return setLum(setSat(bg, sat(src)), vec3(lumBg, lumBg, lumBg));
}

vec3 color(vec3 bg, vec3 src)
{
  float lumBg = lum(bg);
  return setLum(src, vec3(lumBg, lumBg, lumBg));
}

vec3 blend(vec3 bg, vec3 src)
{
  if (blendMode == DARKEN)
  {
    return min(bg, src);
  }
  else if (blendMode == HARDLIGHT)
  {
    return hardlight(bg, src);
  }
  else if (blendMode == LIGHTEN)
  {
    return max(bg, src);
  }
  else if (blendMode == OVERLAY)
  {
    // NOTE: OVERLAY is the inverse of HARDLIGHT
    return hardlight(src, bg);
  }
  else if (blendMode == DIFFERENCE)
  {
    return difference(bg, src);
  }
  else if (blendMode == INVERT)
  {
    return invert(bg);
  }
  else if (blendMode == COLORDODGE)
  {
    return colordodge(bg, src);
  }
  else if (blendMode == COLORBURN)
  {
    return colorburn(bg, src);
  }
  else if (blendMode == SOFTLIGHT)
  {
    return softlight(bg, src);
  }
  else if (blendMode == EXCLUSION)
  {
    return exclusion(bg, src);
  }
  else if (blendMode == HUE)
  {
    return hue(bg, src);
  }
  else if (blendMode == SATURATION)
  {
    return saturation(bg, src);
  }
  else if (blendMode == COLOR)
  {
    return color(bg, src);
  }
  else if (blendMode == LUMINOSITY)
  {
    // NOTE: LUMINOSITY is the inverse of COLOR
    return color(src, bg);
  }
  else
  {
    return vec3(1.0, 0.0, 1.0);
  }
}

void main()
{
  vec4 bg = flixel_texture2D(backgroundSwag, openfl_TextureCoordv);
  vec4 src = flixel_texture2D(sourceSwag, screenCoord);

  // Un-premultiply the alpha before blending
  src.rgb = src.a > 0.0 ? src.rgb / src.a : src.rgb;

  vec3 res = blend(bg.rgb, src.rgb);
  gl_FragColor = vec4(mix(bg.rgb, res.rgb, src.a), mix(bg.a, 1.0, src.a));
}
