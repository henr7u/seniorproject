#version 300 es

precision highp float;
precision highp int;

uniform vec3 iResolution;
uniform float iTime;
uniform float iTimeDelta;
uniform float iFrameRate;
uniform int iFrame;
uniform vec4 iMouse;
uniform sampler2D iChannel0; // Current Buffer A output
uniform bool u_dvsenabled;

out vec4 fragColor;


void mainImage( out vec4 fragColor, in vec2 fragCoord )
{
    float num = texture(iChannel0, fragCoord/iResolution.xy).w;
    vec3 orig = texture(iChannel0, fragCoord/iResolution.xy).xyz;
    
    vec3 col = vec3(num,0,-num);
    if (u_dvsenabled)
        fragColor = vec4(col, 1.0);
    else
        fragColor = vec4(orig, 1);
	// fragColor = vec4(orig + col, 1);

    // if (iMouse.z > 0. && length(iMouse.xy - fragCoord) < 100.)
    //     fragColor = vec4(orig.y);
} 

void main() {
    mainImage(fragColor, gl_FragCoord.xy);
}