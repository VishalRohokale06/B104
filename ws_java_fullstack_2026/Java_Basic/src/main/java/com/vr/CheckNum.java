package com.vr;

import java.util.Scanner;

public class CheckNum {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.println("Enter num");
        int num = sc.nextInt();

        if(num > 0){
            System.out.println("Number is Positive");
        } else if (num == 0) {
            System.out.println("Number is zero");
        } else {
            System.out.println("Number is negative");
        }
    }
}
