package com.vr;

import java.util.Scanner;

public class SumofNum {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.println("Enter Num:");
        int num = sc.nextInt();

        int temp = num;
        int sum = 0;

        while(temp>0){
            int dig = temp % 10;
            sum += dig;
            temp/=10;
        }

        System.out.println("Sum of digits in "+num+" is :"+sum);
    }
}
