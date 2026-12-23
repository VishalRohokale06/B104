package com.vr;

import java.util.Scanner;

public class PassFail {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.println("Enter marks");
        int marks = sc.nextInt();

        if(marks>=400){
            System.out.println("Congratulations! You Passed");
        }else {
            System.out.println("Sorry! You Failed");
        }
    }
}
